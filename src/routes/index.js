import Layout from "../components/Layout";
import DashboardPage from "../pages/DashboardPage";
import DetailsCoursePage from "../pages/DetailsCoursePage";
import FormCreateCoursePage from "../pages/FormCreateCoursePage";
import LoginPage from "../pages/LoginPage";

const DASHBOARD = "dashboard";
const FORM_CREATE_COURSE = "formCreateCourse";
const DETAILS_COURSE = "detailsCourse";

export const RoutePaths = {
  DASHBOARD,
  FORM_CREATE_COURSE,
  DETAILS_COURSE,
};

export const routes = [
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    element: <Layout />,
    children: [
      { path: DASHBOARD, element: <DashboardPage /> },
      {
        path: FORM_CREATE_COURSE,
        element: <FormCreateCoursePage />,
      },
      {
        path: DETAILS_COURSE + "/:courseId",
        element: <DetailsCoursePage />,
      },
    ],
  },
  { path: "*", element: <p>Página não Encontrada</p> },
];
