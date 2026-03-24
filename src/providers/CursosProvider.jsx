import { useReducer, createContext, useEffect, useState } from "react";

export const cursosReducerTypes = {
  INICIALIZAR_LISTA: "inicializarLista",
  INCREMENTAR_CARGA_HORARIA: "incrementarCargaHoraria",
  DECREMENTAR_CARGA_HORARIA: "decrementarCargaHoraria",
  DECREMENTAR_ALUNOS: "decrementarAlunos",
};

// 1º passo: Método que agrega operações em um estado
/* 
function cursosReducer(
  state,
  action = {
    type: String,
    id: String | null,
    dados: Object | null,
    payload: {
      id: String | null,
      avaliacao: Number | null
    },
  }
)
*/
/* function cursosReducer(state, action) {
  switch (action.type) {
    case cursosReducerTypes.INICIALIZAR_LISTA:
      return action.payload.dados;
    case cursosReducerTypes.INCREMENTAR_CARGA_HORARIA:
      let cursos = [...state];
      const { id } = action.payload;
      for (let curso of cursos) {
        const { duracaoTotal } = curso;
        if (curso.id === id) {
          curso.duracaoTotal = duracaoTotal + 1;
          break;
        }
      }
      return cursos;
    default:
      return state;
  }
} */
function cursosReducer(state, action) {
  switch (action.type) {
    case cursosReducerTypes.INICIALIZAR_LISTA:
      return action.payload.dados;
    case cursosReducerTypes.INCREMENTAR_CARGA_HORARIA:
      const idInc = action.payload.id;
      return state.map((curso) =>
        curso.id === idInc
          ? { ...curso, duracaoTotal: curso.duracaoTotal + 1 }
          : curso
      );
    case cursosReducerTypes.DECREMENTAR_CARGA_HORARIA:
      const idDec = action.payload.id;
      return state.map((curso) =>
        curso.id === idDec
          ? { ...curso, duracaoTotal: curso.duracaoTotal - 1 }
          : curso
      );
    case cursosReducerTypes.DECREMENTAR_ALUNOS:
      const idDecAlunos = action.payload.id;
      return state.map((curso) =>
        curso.id === idDecAlunos
          ? { ...curso, alunosInscritos: curso.alunosInscritos - 1 }
          : curso
      );
    default:
      return state;
  }
}

// criar o contexto
export const CursosContext = createContext({
  cursos: [],
});

// criar o provider
export default function CursosProvider({ children }) {
  const [cursos, dispatch] = useReducer(cursosReducer, null);
  const [isLoading, setLoading] = useState(true);
  const [msg, setMsg] = useState(null);

  function getCursoPorId(id) {
    return cursos?.filter((curso) => curso.id == id)[0];
  }

  async function pegarDados() {
    try {
      const response = await fetch("/api/Cursos.json");
      const result = await response.json();
      dispatch({
        type: cursosReducerTypes.INICIALIZAR_LISTA,
        payload: {
          dados: result,
        },
      });
    } catch (error) {
      setMsg(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    pegarDados();
  }, []);

  const contextValue = {
    cursos,
    isLoading,
    msg,
    dispatch,
    getCursoPorId,
  };

  return (
    <CursosContext.Provider value={contextValue}>
      {children}
    </CursosContext.Provider>
  );
}
