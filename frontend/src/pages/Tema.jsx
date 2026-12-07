
import { useEffect, useState } from "react";
import { getAll } from "../services/api";
import "../styles/consulta.css";

export default function Tema() {
   // Armazena as questões, o carregamento, os erros e a resposta aberta.

  const [questoes, setQuestoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [questaoAberta, setQuestaoAberta] = useState(null);

// Armazena os valores da pesquisa e dos filtros.
  const [pesquisa, setPesquisa] = useState("");
  const [temaSelecionado, setTemaSelecionado] = useState("Todos");
  const [anoSelecionado, setAnoSelecionado] = useState("Todos");
  const [vestibularSelecionado, setVestibularSelecionado] = useState("Todos");

  // Verifica o login e carrega as questões
  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    //procura o token de autenticação do usuário.

    if (!token) {
      window.location.href = "/";
      return;
      //se não existir um token, redireciona o usuário para pagina de login.
    }

    buscarQuestoes();
  }, []);

  // Busca todas as questões pelo backend
  async function buscarQuestoes() {
    try {
      setCarregando(true);
      setErro("");

      // await espera a resposta da função getAll, que consulta a API.
      const dados = await getAll();
      setQuestoes(Array.isArray(dados) ? dados : []);
    } catch (error) {
      setErro(error.message || "Não foi possível carregar as questões.");
    } finally {
      setCarregando(false);
    }
  }

  // Cria as opções dos filtros a partir das questões
  const temas = [
    "Todos",
    ...new Set(questoes.map(q => q.nome_tema).filter(Boolean))
  ];

  const anos = [
    "Todos",
    ...new Set(questoes.map(q => String(q.ano_vest)).filter(Boolean))
  ];

  const vestibulares = [
    "Todos",
    ...new Set(questoes.map(q => q.nome).filter(Boolean))
  ];

  // Filtra as questões
  const questoesFiltradas = questoes.filter(questao => {
    const texto = pesquisa.toLowerCase();

    const correspondePesquisa =
      questao.nome?.toLowerCase().includes(texto) ||
      questao.enun_qst?.toLowerCase().includes(texto);

    const correspondeTema =
      temaSelecionado === "Todos" ||
      questao.nome_tema === temaSelecionado;

    const correspondeAno =
      anoSelecionado === "Todos" ||
      String(questao.ano_vest) === anoSelecionado;

    const correspondeVestibular =
      vestibularSelecionado === "Todos" ||
      questao.nome === vestibularSelecionado;

    return (
      correspondePesquisa &&
      correspondeTema &&
      correspondeAno &&
      correspondeVestibular
    );
  });

  // Limpa os filtros e a pesquisa
  function limparFiltros() {
    setPesquisa("");
    setTemaSelecionado("Todos");
    setAnoSelecionado("Todos");
    setVestibularSelecionado("Todos");
    setQuestaoAberta(null);
  }

  // Cria os botões de cada filtro
  function mostrarOpcoes(titulo, opcoes, selecionado, selecionar) {
    return (
      <div className="filter-section">

        <h3 className="filter-title">{titulo}</h3>

        <div className="filter-options">
          {opcoes.map((opcao, index) => (
            <button
              key={`${opcao}-${index}`}
              className={`filter-button ${
                selecionado === opcao ? "active" : ""
              }`}
              onClick={() => selecionar(opcao)}
            >
              {opcao}
            </button>
          ))}
        </div>

      </div>
    );
  }

  return (
    <div className="consulta-container">

      {/* CABEÇALHO */}
      <header className="consulta-header">

        <h1 className="consulta-logo">
          Bio<span>Vest</span>
        </h1>

        <nav className="consulta-nav">
  <a href="/home">Home</a>
</nav>

      </header>

      {/* TÍTULO */}
      <section className="consulta-intro">

        <h2>Explore as questões</h2>

        <p>
          Pesquise e pratique seus conhecimentos de Biologia.
        </p>

      </section>

      {/* PESQUISA */}
      <div className="search-box">

        <span className="search-icon">⌕</span>

        <input
          type="text"
          placeholder="Pesquisar questões..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
        />

      </div>

      {/* FILTROS */}
      <section className="filters">

        {mostrarOpcoes(
          "Tema",
          temas,
          temaSelecionado,
          setTemaSelecionado
        )}

        {mostrarOpcoes(
          "Ano",
          anos,
          anoSelecionado,
          setAnoSelecionado
        )}

        {mostrarOpcoes(
          "Vestibular",
          vestibulares,
          vestibularSelecionado,
          setVestibularSelecionado
        )}

      </section>

      <button
        className="clear-button"
        onClick={limparFiltros}
      >
        Limpar pesquisas e filtros
      </button>

      {/* RESULTADOS */}
      <section className="results">

        <div className="results-header">

          <h2>Questões encontradas</h2>

          <p>
            {questoesFiltradas.length} resultado(s)
          </p>

        </div>

        {carregando && (
          <p className="loading">
            Carregando questões...
          </p>
        )}

        {erro !== "" && (
          <div className="error-message">

            <p>{erro}</p>

            <button onClick={buscarQuestoes}>
              Tentar novamente
            </button>

          </div>
        )}

        {!carregando && !erro && questoesFiltradas.length === 0 && (
          <p className="empty-message">
            Nenhuma questão encontrada.
          </p>
        )}

        {!carregando && questoesFiltradas.map((questao, index) => (

          <article
            className="question-card"
            key={questao.num_qst ?? index}
          >

            <div className="question-info">

              <h3>{questao.nome_tema}</h3>

              <p>
                {questao.nome} • {questao.ano_vest}
              </p>

            </div>

            <p className="question-text">
              {questao.enun_qst}
            </p>

            <button
              className="answer-button"
              onClick={() =>
                setQuestaoAberta(
                  questaoAberta === questao.num_qst
                    ? null
                    : questao.num_qst
                )
              }
            >
              {questaoAberta === questao.num_qst
                ? "Ocultar resposta"
                : "Ver resposta"}
            </button>

            {questaoAberta === questao.num_qst && (

              <div className="answer-box">

                <h4>Resposta</h4>

                <p>{questao.enun_res}</p>

                <h4>Comentário</h4>

                <p>{questao.comentario}</p>

              </div>

            )}

          </article>

        ))}

      </section>

    </div>
  );
}
