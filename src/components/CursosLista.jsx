import { useState, useContext } from "react";
import { CursosContext } from "../providers/CursosProvider";
import CursoCard from "./CursoCard";
import CursosControleLista from "./CursosControleLista";
import CursosEstatisticas from "./CursosEstatisticas";

export default function CursosLista() {
  const { cursos } = useContext(CursosContext);
  let listaCursosFiltrada = cursos ? [...cursos] : [];
  // const [listaCursos, setListaCursos] = useState(cursos);
  const [termoFiltro, setTermoFiltro] = useState(null);

  function alterarTermoFiltro(termo) {
    setTermoFiltro(termo);
  }

  if (termoFiltro?.length > 0) {
    listaCursosFiltrada = listaCursosFiltrada.filter((curso) => {
      const termoLower = termoFiltro.toLowerCase();
      const tituloLower = curso.titulo.toLowerCase();
      const categoriaLower = curso.categoria.toLowerCase();
      const statusLower = curso.status.toLowerCase();
      return (
        curso.id.includes(termoLower) ||
        tituloLower.includes(termoLower) ||
        statusLower.includes(termoLower) ||
        categoriaLower.includes(termoLower)
      );
    });
    // setListaCursos(listaCursosFiltrada);
  }

  function calcularMedia(propriedade) {
    const somaTotal = cursos.reduce((soma, curso) => {
      return soma + curso[propriedade];
    }, 0);
    return somaTotal / cursos.length;
  }

  function calcularEstatisticas() {
    const totalCursos = cursos.length;
    const mediaAlunosPorCurso = calcularMedia("alunosInscritos");
    const mediaAvaliacao = calcularMedia("avaliacao");
    return {
      totalCursos,
      mediaAlunosPorCurso,
      mediaAvaliacao,
    };
  }

  return (
    <>
      <h3>Lista de Cursos</h3>
      <CursosEstatisticas estatisticas={calcularEstatisticas()} />
      <CursosControleLista alterarTermoFiltro={alterarTermoFiltro} />
      {listaCursosFiltrada.map((curso) => (
        <CursoCard curso={curso} />
      ))}
    </>
  );
}
