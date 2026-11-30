
import "../styles/home.css";
import { useEffect } from "react";

export default function Home() {

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");

    if (!token) {
      window.location.href = "/";
    }
  }, []);

  // Função de logout
  function logout() {
    localStorage.removeItem("jwtToken");
    window.location.href = "/";
  }

  return (
    <div className="container">

      {/* CABEÇALHO */}
      <header className="header">

        <div>
          <h1 className="logo">
            Bio<span>Vest</span>
          </h1>

          <p className="subtitle">
            SEU UNIVERSO DE BIOLOGIA
          </p>
        </div>

        <button className="logout-btn" onClick={logout}>
          Sair
        </button>

      </header>

      {/* BOAS-VINDAS */}
      <section className="welcome">

        <p className="welcome-small">
          OLÁ, ESTUDANTE! 👋
        </p>

        <h2>
          Aprenda Biologia
          <br />
          de um jeito <span>simples.</span>
        </h2>

        <p className="welcome-description">
          Explore conteúdos, estude para vestibulares
          e teste seus conhecimentos.
        </p>

        <div className="decorative">
          <span>🧬</span>
          <span>🌿</span>
          <span>🔬</span>
        </div>

      </section>

      {/* CONTEÚDOS */}
      <section className="contents">

        <div className="section-header">
          <h2>Explore as questões</h2>
          <p>Encontre questões e pratique seus conhecimentos</p>
        </div>

        <div className="botoes">

          <a href="/tema" className="botao">
            <span className="card-emoji">🧬</span>
            <h3>Questões</h3>
            <p>Pesquise por tema, ano ou vestibular</p>
          </a>

        </div>

      </section>

    </div>
  );
}
