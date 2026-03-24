import { useContext } from "react";
import { useParams } from "react-router";
import { CursosContext } from "../providers/CursosProvider";

import styles from "./DetailsCoursePage.module.css";

export default function DetailsCoursePage() {
  const { courseId } = useParams();
  const { getCursoPorId } = useContext(CursosContext);

  const {
    id,
    titulo,
    descricao,
    categoria,
    modulos,
    instrutorId,
    dataCriacao,
    status,
    thumbnail,
    nivel,
    duracaoTotal,
    alunosInscritos,
    avaliacao,
    tags,
  } = getCursoPorId(courseId);

  return (
    <div className={styles.detailsCoursePageContainer}>
      <h2>Detalhes do curso {id}</h2>
      <section className={styles.sectionHeader}>
        <h3>{titulo}</h3>
        <p>{descricao}</p>
      </section>
      <section className={styles.sectionMeta}>
        <span>{categoria}</span>
        <span>{dataCriacao}</span>
        <span>{status}</span>
        <span>{nivel}</span>
        <span>{duracaoTotal}</span>
        <span>{alunosInscritos}</span>
        <span>{avaliacao}</span>
      </section>
      {/* <span>{modulos}</span> */}
      <section>
        <p>{instrutorId}</p>
      </section>
      <section>
        <p>{tags}</p>
      </section>
    </div>
  );
}
