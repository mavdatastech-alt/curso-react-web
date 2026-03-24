import { useState } from "react";
import { useNavigate } from "react-router";
import { RoutePaths } from "../routes";

export default function LoginPage() {
  const [usuario, setUsuario] = useState({
    email: "",
    senha: "",
  });
  const [mensagemEmailErro, setMensagemEmailErro] = useState(null);
  const [mensagemSenhaErro, setMensagemSenhaErro] = useState(null);

  const navigate = useNavigate();

  function handlerInput(event, property) {
    const { value } = event.target;
    let alterUsuario = { ...usuario };
    alterUsuario[property] = value;
    setUsuario(alterUsuario);
    setMensagemEmailErro("");
    setMensagemSenhaErro("");
  }

  function handlerBtnAction(event) {
    event.preventDefault();
    let contemErro = false;
    if (usuario.email.length <= 0) {
      contemErro = true;
      setMensagemEmailErro("Informe um email válido");
    }
    if (usuario.senha.length <= 0) {
      contemErro = true;
      setMensagemSenhaErro("Informe uma senha válida");
    }
    // lógica de autenticação
    if (!contemErro) navigate(RoutePaths.DASHBOARD);
  }

  return (
    <>
      <h1>Acesso</h1>
      <form>
        <label htmlFor="inputAcessoEmail">
          <p>Email</p>
          <input
            value={usuario.email}
            id="inputAcessoEmail"
            type="email"
            placeholder="Email"
            onChange={(e) => handlerInput(e, "email")}
          />
          {mensagemEmailErro && <p>{mensagemEmailErro}</p>}
        </label>
        <label htmlFor="inputAcessoSenha">
          <p>Senha</p>
          <input
            value={usuario.senha}
            id="inputAcessoSenha"
            type="password"
            placeholder="Senha"
            onChange={(e) => handlerInput(e, "senha")}
          />
          {mensagemSenhaErro && <p>{mensagemSenhaErro}</p>}
        </label>
        <button onClick={handlerBtnAction}>Acessar</button>
      </form>
    </>
  );
}
