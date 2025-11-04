import { Outlet } from "react-router-dom";
import PageNav from "../components/PageNav";
import PageFooter from "../components/PageFooter";

function MainLayout() {
  return (
    <div className="app-container">
      <PageNav></PageNav>
      <main className="content">
        <Outlet />
      </main>
      <PageFooter />
    </div>
  );
}

export default MainLayout;
