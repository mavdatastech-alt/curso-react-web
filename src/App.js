import DashboardPage from "./pages/DashboardPage";
import FormCreateCoursePage from "./pages/FormCreateCoursePage";
import Layout from "./components/Layout";
import "./styles.css";
import { Route, Routes } from "react-router";
import { routes } from "./routes";

function gerarRotas(rotas) {
  return rotas.map((rt) => {
    if (rt.children) {
      return <Route {...rt}>{gerarRotas(rt.children)}</Route>;
    }
    return <Route {...rt} />;
  });
}

export default function App() {
  return (
    <div className="App">
      <Routes>{gerarRotas(routes)}</Routes>
    </div>
  );
}

// export default function App() {
//   return (
//     <div className="App">
//       <Routes>
//         {routes.map((route) => (
//           <Route {...route} />
//         ))}
//       </Routes>
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <div className="App">
//       <Routes>
//         {/* <Route path="/auth"> */}
//         {/* <Route element={<Layout />}> */}
//         <Route path="/auth" element={<Layout />}>
//           <Route index element={<DashboardPage />} />
//           <Route
//             path={RoutePaths.FORM_CREATE_COURSE}
//             element={<FormCreateCoursePage />}
//           />
//         </Route>
//         <Route path="*" element={<p>Página não Encontrada</p>} />
//       </Routes>
//     </div>
//   );
// }
