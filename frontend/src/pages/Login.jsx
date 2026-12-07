
// Importa o useState para controlar os dados da tela
import { useState } from "react";

// Importa a função responsável pelo login na API
import { login } from "../services/api";

// Importa o estilo da página
import "../styles/login.css";

// Componente principal da tela de login
export default function Login() {

  // Estados que armazenam o e-mail, a senha e as mensagens
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  // Função executada ao enviar o formulário
  async function handleSubmit(e) {
    e.preventDefault(); // Impede o recarregamento da página

    try {
      // Envia o e-mail e a senha para o backend
      const data = await login(email, password);

      // Salva o token de autenticação recebido
      localStorage.setItem("jwtToken", data.token);

      // Redireciona para a página inicial
      window.location.href = "/home";

    } catch {
      // Exibe uma mensagem caso o login não seja realizado
      setMsg("Login inválido");
    }
  }

  // Exibe a interface da página de login
  return (
    <main>
      <div className="panel login-panel">
        <h2>Login</h2>

        {/* Exibe a mensagem somente quando houver um erro */}
        {msg && (
          <div className="message">
            {msg}
          </div>
        )}

        {/* Formulário que recebe os dados de acesso */}
        <form onSubmit={handleSubmit}>

          {/* Campo para inserir o e-mail */}
          <div className="form-row">
            <label>E-mail</label>
            <input
              type="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Campo para inserir a senha */}
          <div className="form-row">
            <label>Senha</label>
            <input
              type="password"
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Botão que envia os dados para realizar o login */}
          <div className="button-row">
            <button type="submit">
              Entrar
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}
