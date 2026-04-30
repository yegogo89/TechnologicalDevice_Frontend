import Footer from "../components/componentFooter/Footer";
import Header from "../components/componentHeader/Header";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1">
        <Outlet /> {/* aquí se renderiza Body o Compras según la ruta */}
      </main>
      <Footer />
    </div>
  );
};
export default MainLayout;
