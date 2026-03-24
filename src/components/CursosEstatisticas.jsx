export default function CursosEstatisticas({ estatisticas }) {
  const { totalCursos, mediaAlunosPorCurso, mediaAvaliacao } = estatisticas;
  return (
    <>
      <h3>Estatísticas</h3>
      <p>Total de Cursos: {totalCursos}</p>
      <p>Média de Alunos/Curso: {mediaAlunosPorCurso.toFixed(0)}</p>
      <p>Média Avaliação: {mediaAvaliacao.toFixed(1)}</p>
    </>
  );
}
