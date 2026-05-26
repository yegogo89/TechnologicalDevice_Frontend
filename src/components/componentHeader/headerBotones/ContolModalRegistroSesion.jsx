import {   useState } from "react";
import ModalRegistro from "./FormModalRegistro";
import ModalInicioSesion from "./FormModalInicioSesion";
import ForgotPasswordModal from "./ModalForgotPassword";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const ContolModalRegistroSesion = ({ usuario, setUsuario }) => {
  const navigation = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [perfilOpen, setPerfilOpen] = useState(false); //estado para controlar el menu del perfil (abierto/cerrado)


  // efecto para cerrar el menu del perfil al hacer clic fuera de él

  const openForgotPassword = () => {
    setShowLogin(false); //cerra el modal del login 
    setShowForgotModal(true); // abre el el modal passwordForgot
  };

  return (
    <div className="container mt-n5">

      {/* usuario no logueado */}
      {!usuario ? (
      <>
      {/* Botón para inicia sesion */}
      <Button
        className="btn btn-outline-primary m-2"
        onClick={() => setShowLogin(true)} 
        style={{ backgroundColor: "#080f01ff" }}
        >
        Iniciar sesión 
      </Button>

      {/* Botón para regitrarse */}
      <Button
        className="btn btn-link custom-hover"
        style={{ backgroundColor: "#080f01ff" }}
        onClick={() => setShowRegister(true)}
        >
        Registrarse
      </Button>
      </>
      ) : (
        <div className ="d-flex justify-content-center align-items-start ">

          {/*boton con nombre del usaurio */}
       <Button className="btn btn-outline-primary " 
          onClick={() => setPerfilOpen(prev =>!prev)}
          style={{  backgroundColor: "#000000ff", borderColor: "rgb(205, 203, 219)" }}
          >
            <i className="bi bi-person-circle me-2"></i>
            <span>{usuario?.nombre}</span>
            <i className={`bi ${perfilOpen ? "bi-chevron-up" : "bi-chevron-down"} ms-2`}></i>
       </Button>
         

          {/*el menu del boton perfin donde aparece nombre del usuario*/}
          {perfilOpen && (
          <ul className="dropdown-menu show position-absolute" style={{top: "44%", right: 30, backgroundColor: "rgb(49, 57, 41)" }}>

            <li>
              <Button className="dropdown-item text-success     ">
                Perfil
                </Button>
            </li>

            <li>
              <Button className="dropdown-item text-success ">
                Actualizar datos
                </Button>
            </li>

            <li>
              <Button className="dropdown-item text-success ">
              Agregar direccion
            </Button>
            </li>
            <div className="dropdown-divider"></div>

            <li>
              <Button className="dropdown-item text-danger" 
              onClick={() => {
                setUsuario(null);
                localStorage.removeItem("usuario"); // Elimina el usuario del localStorage al cerrar sesión
                
                navigation("/"); // Redirige al usuario a la página de inicio de sesión después de cerrar sesión
              }}>
                Cerrar sesión
              </Button>
            </li>
          </ul>
          )}
        </div>      
      )}
      
      {/* Modal de inicio de sesión */}
      {showLogin && (
        <ModalInicioSesion
          closeModal={() => setShowLogin(false)}
          setUsuario={setUsuario } //pasamos la función para cerrar el modal al iniciar sesión
          openRegister={() => {
            setShowRegister(true); // abre registro
            setShowLogin(false); // cierra login
          }}
          openForgotPassword = {openForgotPassword}
        />
      )}
       {/* Modal de recuperar contraseña */}
      {showForgotModal && (
        <ForgotPasswordModal
          show={showForgotModal}
          onClose={() => setShowForgotModal(false)}
        />
      )}


      {/* el modal de registro se muestra solo si el usuario no está logueado y se ha hecho clic en el botón de registro */}
      {showRegister && (<ModalRegistro closeModal={() => 
                        {setShowRegister(false);}}/>
      )}
    </div>
  );
};
export default ContolModalRegistroSesion;
