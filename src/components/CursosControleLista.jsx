export default function CursosControleLista({ alterarTermoFiltro }) {
  return (
    <>
      <input
        type="text"
        placeholder="Filtra lista de cursos..."
        onChange={(e) => {
          alterarTermoFiltro(e.target.value);
        }}
      />
      <select name="" id="">
        <option value={null}>Ordenar por...</option>
        <option value={"titulo"}>Título</option>
        <option value={"categoria"}>Categoria</option>
      </select>
    </>
  );
}
