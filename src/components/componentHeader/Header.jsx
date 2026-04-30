import {lazy, Suspense, useState } from "react"; 
import ContolModalRegistroSesion from "./headerBotones/ContolModalRegistroSesion";
import CompraMenu from "./headerMenu/CompraMenu";

const LogoNombre = lazy(() => import("./logoNombre/LogoNombre"));
const Inicio     = lazy(() => import("./headerMenu/Inicio"));
const Pagos      = lazy(() => import("./headerMenu/PagosMenu"));
const Envios     = lazy(() => import("./headerMenu/EnviosMenu"));
const Busqueda   = lazy(() => import("./headerBotones/Busqueda"));

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toogleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="text-white" style={{ backgroundColor: "#516d51ff" }}>
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">      

          <Suspense fallback={<div>Cargando...</div>}>
            <LogoNombre />
          </Suspense>

         <button
            className="navbar-toggler flex-column"
            type="button"                     
            onClick={toogleMenu}
            aria-expanded={menuOpen}            
            style={{ backgroundColor: "transparent" }} 
            >
            {menuOpen ? (<i className="bi bi-x" style={{ fontSize: "1.3rem", color: "white" }}></i>):
            (<i className="bi bi-list" style={{ width: "1.5rem", height: "1.5rem", color: "white"}}></i>)}            
          </button>

          {/* Menú de navegación */}
          <div
            className={`collapse navbar-collapse justify-content-lg-end
             ${menuOpen ? "show" : ""}`}>
            <div className="d-flex justify-content-center">
            <ul className="navbar-nav flex-column text-end flex-lg-row ">
                <Inicio />   
                <CompraMenu />
                <Pagos />
                <Envios />                                   
            </ul>
            </div>

            <div className="d-flex flex-column align-items-center">
              <div className="d-flex justify-content-center gap-3 mb-2">                
                <ContolModalRegistroSesion />
              </div>
              <div className="w-100 d-flex justify-content-center">
                <Busqueda />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
};
export default Header;
