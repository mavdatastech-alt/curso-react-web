import { useContext } from "react";
import { CursosContext } from "../providers/CursosProvider";
import CursosLista from "../components/CursosLista";

export default function DashboardPage() {
  const { cursos, isLoading, msg } = useContext(CursosContext);

  const styleSectionContainer = {
    paddingBottom: "140px",
  };

  return (
    <section style={styleSectionContainer}>
      <h1>Admin Dashboard</h1>
      {isLoading && <p>Carregando Dados...</p>}
      {!isLoading && msg && <p>{msg}</p>}
      {!isLoading && cursos?.length > 0 && <CursosLista />}
    </section>
  );
}
