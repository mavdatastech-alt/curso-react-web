import { useState } from "react";
import "./FormCreateCoursePage.css";
import { Link } from "react-router";
import { RoutePaths } from "../routes";

export default function FormCreateCoursePage() {
  const [novoCurso, setNovoCurso] = useState({
    titulo: "",
    descricao: "",
    categoria: "",
    instrutorId: "",
    dataCriacao: new Date(),
    status: "",
    thumbnail: "",
    nivel: "",
    duracaoTotal: 0,
    alunosInscritos: 0,
    avaliacao: 0,
    tags: [],
  });

  /* function handleFormTitulo(e) {
    const { value } = e.target;
    setNovoCurso({...novoCurso, titulo: value});
  } */
  function handleForm(event, atributo) {
    let { value, type, checked } = event.target;
    let curso = { ...novoCurso };

    // TODO: Implementar tratamentos quando necessário.
    if (type === "number") value = Number(value);
    else if (type === "date") value = new Date(value);
    else if (type === "checkbox") {
      let values = curso[atributo];
      if (checked) {
        values.push(value);
      } else {
        values = values.filter((el) => el !== value);
      }
      value = values;
    }
    curso[atributo] = value;
    setNovoCurso(curso);
  }

  const categorias = [
    "Frontend",
    "Backend",
    "Fullstack",
    "Mobile",
    "DevOps",
    "Data Science",
    "Machine Learning / IA",
    "Cloud Computing",
    "Banco de Dados",
    "Segurança da Informação",
    "UI/UX Design",
    "Testes e Qualidade",
    "Arquitetura de Software",
    "Carreira e Soft Skills",
    "Jogos Digitais",
    "Internet das Coisas (IoT)",
  ];
  const statusPossiveis = ["Rascunho", "Publicado", "Arquivado"];
  const niveis = ["iniciante", "intermediario", "avancado", "especializacao"];
  const sugestoesTags = [
    "javascript",
    "python",
    "java",
    "c#",
    "php",
    "typescript",
    "react",
    "vue",
    "angular",
    "nodejs",
    "express",
    "django",
    "spring boot",
    "flutter",
    "react native",
    "swift",
    "kotlin",
    "docker",
    "kubernetes",
    "aws",
    "azure",
    "gcp",
    "devops",
    "sql",
    "nosql",
    "mysql",
    "postgresql",
    "mongodb",
    "machine learning",
    "ia",
    "data science",
    "pandas",
    "tensorflow",
    "html",
    "css",
    "sass",
    "tailwind",
    "bootstrap",
    "git",
    "github",
    "ci/cd",
    "testes",
    "jest",
    "cypress",
    "ux/ui",
    "figma",
    "photoshop",
    "design",
    "seguranca",
    "ethical hacking",
    "linux",
    "redes",
    "metodologias ageis",
    "scrum",
    "kanban",
    "lideranca",
  ];

  return (
    <section className="form_create_course_container">
      {/* <ul>
        <li>
          <Link to={RoutePaths.DASHBOARD}>Dashboard</Link>
        </li>
        <li>
          <Link to={RoutePaths.FORM_CREATE_COURSE}>Novo Curso</Link>
        </li>
      </ul> */}
      <h1>Novo Curso</h1>
      <form onSubmit={() => {}}>
        <label className="lblForm" htmlFor="inputCreateCourseTitle">
          <p>Título</p>
          <input
            id="inputCreateCourseTitle"
            type="text"
            placeholder="Título do Curso"
            value={novoCurso.titulo}
            onChange={(e) => handleForm(e, "titulo")}
          />
        </label>
        <label className="lblForm" htmlFor="inputCreateCourseDescription">
          <p>Descrição</p>
          <textarea
            id="inputCreateCourseDescription"
            placeholder="Descrição do Curso"
            value={novoCurso.descricao}
            onChange={(e) => handleForm(e, "descricao")}
          />
        </label>
        <label className="lblForm" htmlFor="inputCreateCourseCategory">
          <p>Categoria</p>
          <select
            value={novoCurso.categoria}
            onChange={(e) => handleForm(e, "categoria")}
            id="inputCreateCourseCategory"
            type="text"
          >
            {categorias.map((categoria) => (
              <option value={categoria}>{categoria}</option>
            ))}
          </select>
        </label>
        <label className="lblForm" htmlFor="inputCreateCourseInstrutorName">
          <p>Instrutor</p>
          <input
            id="inputCreateCourseInstrutorName"
            type="text"
            placeholder="Nome do Instrutor"
            value={novoCurso.instrutorId}
            onChange={(e) => handleForm(e, "instrutorId")}
          />
        </label>
        <label className="lblForm" htmlFor="inputCreateCourseCreatedDate">
          <p>Data de Criação</p>
          <input
            id="inputCreateCourseCreatedDate"
            type="date"
            value={novoCurso.dataCriacao.toLocaleDateString()}
            onChange={(e) => handleForm(e, "dataCriacao")}
          />
        </label>
        <div className="divInputContainer" id="inputCreateCourseRadioStatus">
          <p>Status</p>
          <div className="divInputContainerOptions">
            {statusPossiveis.map((status) => (
              <label
                className="lblForm"
                htmlFor={`inputCreateCourseRadioStatus${status}`}
              >
                <input
                  id={`inputCreateCourseRadioStatus${status}`}
                  type="radio"
                  value={status}
                  onChange={(e) => handleForm(e, "status")}
                  checked={novoCurso.status === status}
                />
                <p>{status}</p>
              </label>
            ))}
          </div>
        </div>
        <label className="lblForm" htmlFor="inputCreateCourseThumbnail">
          <p>URL da capa</p>
          <input
            id="inputCreateCourseThumbnail"
            type="url"
            placeholder="URL da imagem da capa"
            value={novoCurso.thumbnail}
            onChange={(e) => handleForm(e, "thumbnail")}
          />
        </label>
        <div className="divInputContainer" id="inputCreateCourseRadioNivel">
          <p>Nível</p>
          <div className="divInputContainerOptions">
            {niveis.map((nivel) => (
              <label
                className="lblForm"
                htmlFor={`inputCreateCourseRadioNivel${nivel}`}
              >
                <input
                  id={`inputCreateCourseRadioNivel${nivel}`}
                  type="radio"
                  value={nivel}
                  onChange={(e) => handleForm(e, "nivel")}
                  checked={novoCurso.nivel === nivel}
                />
                <p>{nivel}</p>
              </label>
            ))}
          </div>
        </div>
        <label className="lblForm" htmlFor="inputCreateCourseDuration">
          <p>Duração Total</p>
          <input
            id="inputCreateCourseDuration"
            type="number"
            min={1}
            max={10}
            placeholder="Duração Total em Horas"
            value={novoCurso.duracaoTotal}
            onChange={(e) => handleForm(e, "duracaoTotal")}
          />
        </label>
        <label className="lblForm" htmlFor="inputCreateCourseStudentsNumber">
          <p>Quantidade de Alunos</p>
          <input
            id="inputCreateCourseStudentsNumber"
            type="number"
            min={0}
            max={30}
            placeholder="Quantidade de Alunos"
            value={novoCurso.alunosInscritos}
            onChange={(e) => handleForm(e, "alunosInscritos")}
          />
        </label>
        <label className="lblForm" htmlFor="inputCreateCourseStudentsRate">
          <p>Avaliação</p>
          <input
            id="inputCreateCourseStudentsRate"
            type="number"
            min={0.0}
            max={5.0}
            step={0.1}
            placeholder="Avaliação"
            value={novoCurso.avaliacao}
            onChange={(e) => handleForm(e, "avaliacao")}
          />
        </label>
        <div className="divInputContainer" id="inputCreateCourseTags">
          <p>Tags</p>
          <div className="divInputContainerOptions">
            {sugestoesTags.map((tag) => (
              <label
                className="lblForm"
                htmlFor={`inputCreateCourseTags${tag}`}
              >
                <input
                  id={`inputCreateCourseTags${tag}`}
                  type="checkbox"
                  value={tag}
                  checked={novoCurso.tags.includes(tag)}
                  onChange={(e) => handleForm(e, "tags")}
                />
                <p>{tag}</p>
              </label>
            ))}
          </div>
        </div>
        <div className="form_create_course_line">
          <hr />
        </div>
        <button>Cadastrar</button>
      </form>
    </section>
  );
}
