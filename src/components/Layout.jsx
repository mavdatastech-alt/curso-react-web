import { Link, NavLink, Outlet } from "react-router";
import CursosProvider from "../providers/CursosProvider";
import { RoutePaths } from "../routes";
import "./Layout.css";

export default function Layout() {
  function aplicarEstilo({ isActive }) {
    // lógica
    return isActive ? "navlink_active" : "";
  }

  return (
    <main>
      <header className="layout_header_container">
        <h1>Plataforma de Cursos</h1>
        <nav className="layout_header_nav_container">
          <ul>
            <li>
              <NavLink className={aplicarEstilo} to={RoutePaths.DASHBOARD}>
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink
                className={aplicarEstilo}
                to={RoutePaths.FORM_CREATE_COURSE}
              >
                Novo Curso
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>
      <CursosProvider>
        <Outlet />
      </CursosProvider>
      <footer className="layout_footer_container">
        <section>
          <p>Acessos Rápidos</p>
          <ul>
            <li>Cursos</li>
            <li>Trilhas</li>
            <li>Eventos</li>
          </ul>
        </section>
        <section>
          <h5>Contatos</h5>
        </section>
      </footer>
    </main>
  );
}
