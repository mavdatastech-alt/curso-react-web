import { useContext } from "react";
import { useNavigate } from "react-router";
import { cursosReducerTypes, CursosContext } from "../providers/CursosProvider";
import { RoutePaths } from "../routes";
import styles from "./CursoCard.module.css";

export default function CursoCard({ curso }) {
  const { dispatch } = useContext(CursosContext);
  const navigate = useNavigate();

  function handlerBtnVer() {
    // navegar para details informando o course_id
    navigate("/" + RoutePaths.DETAILS_COURSE + "/" + curso.id);
  }

  return (
    <>
      <div className={styles.curso_card_container}>
        <div>
          <button onClick={handlerBtnVer}>Ver</button>
        </div>
        <div className={styles.curso_card_container_info}>
          <p>{curso.id}</p>
          <p>{curso.titulo}</p>
          {/* <p>{curso.descricao}</p> */}
        </div>
        <div className={styles.curso_card_container_meta}>
          <span>{curso.categoria}</span>
          <span>{curso.status}</span>
          <span>
            <button
              onClick={() => {
                dispatch({
                  type: cursosReducerTypes.DECREMENTAR_CARGA_HORARIA,
                  payload: {
                    id: curso.id,
                  },
                });
              }}
            >
              -
            </button>
            Carga Horária: {curso.duracaoTotal}h
            <button
              onClick={() => {
                dispatch({
                  type: cursosReducerTypes.INCREMENTAR_CARGA_HORARIA,
                  payload: {
                    id: curso.id,
                  },
                });
              }}
            >
              +
            </button>
          </span>
          <span>
            <button
              onClick={() => {
                dispatch({
                  type: cursosReducerTypes.DECREMENTAR_ALUNOS,
                  payload: {
                    id: curso.id,
                  },
                });
              }}
            >
              -
            </button>
            Alunos: {curso.alunosInscritos}
          </span>
          <span>Avaliação: {curso.avaliacao}/5.0</span>
        </div>
      </div>
    </>
  );
}
