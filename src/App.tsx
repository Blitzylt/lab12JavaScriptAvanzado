import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import MainLayout from "./pages/layouts/MainLayout";
import DashboardLayout from "./pages/layouts/DashboardLayout";
import PageAbout from "./pages/PageAbout";
import NotFound from "./pages/components/NotFound";
import PersonLayout from "./pages/layouts/PersonLayout";
import PagePersonList from "./pages/person/PagePersonList";
import PagePersonNew from "./pages/person/PagePersonNew";
import PagePersonView from "./pages/person/PagePersonView";
import 'bootstrap/dist/css/bootstrap.min.css';



const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <DashboardLayout /> },
      { path: "/about", element: <PageAbout /> },
      {
        path: "/personas",
        element: <PersonLayout />,

        children: [
          { path: "", element: <PagePersonList /> },

          { path: "new", element: <PagePersonNew /> },

          { path: "view", element: <PagePersonView /> },

          { path: "edit/:id", element: <PagePersonNew /> },

          { path: "*", element: <NotFound /> },

        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
