import {lazy, Suspense, useState } from "react"; 
import ContolModalRegistroSesion from "./headerBotones/ContolModalRegistroSesion";
import CompraMenu from "./headerMenuClientes/CompraMenu";
import { useNavigate } from "react-router-dom";

const LogoNombre = lazy(() => import("./logoNombre/LogoNombre"));
const Inicio     = lazy(() => import("./headerMenuClientes/Inicio"));
const Pagos      = lazy(() => import("./headerMenuClientes/PagosMenu"));
const Envios     = lazy(() => import("./headerMenuClientes/EnviosMenu"));
const Productos   = lazy(() => import("./headerMenuClientes/ProductosMenu"));
const Busqueda   = lazy(() => import("./headerBotones/Busqueda"));

const Header = () => {

  const [menuOpen, setMenuOpen] = useState(false); //estado para controlar el menu en movil (abierto/cerrado)
  const toogleMenu = () => setMenuOpen(!menuOpen); // funcion para abrir/cerrar el menu en movil

  const [usuario, setUsuario] = useState(() => { //estado para controlar el usuario logueado
    try {
      const storedUser = localStorage.getItem("usuario");
      return storedUser ? JSON.parse(storedUser) : null; // carga el usuario del localStorage o null si no hay
      
    } catch (error) {
      console.error("Error al cargar el usuario del localStorage:", error);
      return null; // en caso de error, retorna null para evitar problemas en la aplicación
      
    }
    return JSON.parse(localStorage.getItem("usuario")); // carga el usuario del localStorage
   });

  return (
    <header className="text-white" style={{ backgroundColor: "#516d51ff" }}>
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">      

          <Suspense fallback={<div>Cargando...</div>}>
            <LogoNombre />
          </Suspense>

      {/* Botón de menú para movil "x* y tipo lista*/}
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
            <Suspense fallback={<div className="text-white">Cargando menú...</div>}>
             <div className="d-flex justify-content-center">
                  <ul className="navbar-nav flex-column text-end flex-lg-row ">
                    {usuario && (
                      <>
                        <Inicio />
                        <Productos />
                        <CompraMenu />
                        <Pagos />
                        <Envios />
                      </>
                    )}
                  </ul>
             </div>
            </Suspense>

            <div className="d-flex flex-column align-items-center">
              <div className="d-flex justify-content-center gap-3 mb-2">                
                <ContolModalRegistroSesion /*este componente hijo debe saber si hay un usuario logueado o no y actualizar el login*/
                usuario={usuario} 
                setUsuario={setUsuario} />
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
