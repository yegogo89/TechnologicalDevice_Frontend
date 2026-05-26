import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import { useUser } from '../../../pages/context/userContext'; // importa el contexto 
import { useNavigate } from 'react-router-dom';
import axios from "axios";


const ModalInicioSesion = ({ closeModal, openRegister, openForgotPassword, setUsuario }) => {
  const navigate = useNavigate();

  const [correoElectronico, setCorreoElectronico] = useState(" ") ;
  const [password, setPassword] = useState("") ;
  const [loading, setLoading ] = useState(false);
  const [error, setError] = useState(null);
  

  const handleLogin = async (e) => {
       e.preventDefault(); // evita que la pagina se recargue
        setLoading(true);// 
        setError("");

         if(!correoElectronico.trim() || !correoElectronico.includes("@"))
        {return setError("el Correo Electronico es obligatorio y debe ser valido");}

         if(!password.trim() || password.length < 7){
        setError("el password  es obligatorio y debe conteneer al menos 7 caracteres"); } 

     try { 
         const response = await axios.post(
        "http://localhost:8080/api/usuarios/login", 
        {
        correoElectronico: correoElectronico.trim(), 
        password: password
        } 
       );

      localStorage.setItem("usuario", JSON.stringify(response.data)); // guarda el usuario en el localStorage
      setUsuario(response.data); // actualiza el estado del usuario
      console.log("Usuario logueado:", response.data);

      console.log(response.data);
      alert("inicio de sesion exitoso");
      closeModal(true);
       }
      catch(error) {
        console.error(error.response?.data || error.message || "Error al iniciar sesión");  

        const status = error.response?.status;

        switch (status) {
          case 401:
            setError(error.response.data?.message || "contraseña incorrecta");
            alert("contraseña incorrecta");
            break;
          case 404:
            setError(error.response.data?.message || "usuario no encontrado");
            alert("usuario no encontrado");
            break;
        
          default:
            setError("Error servidor");
            alert("Error servidor");
        }
      }
  }

  //funcion login
  /**const handleLogin = () => {
    setLoading(true);
    setError(null);
    
    try{
      let userDate;

      //aqui se decide el rol segun el email 
      if (correoElectronico === "admin@admin.com") {
        userDate = {name: "Administrador", role: "admin"};        
      } else {
        userDate = {name: "Cliente", role: "Cliente"}
      }

      // se llama al login del contexto 
      login(userDate);

      // redirige segun el rol
      if(userDate.role === "admin"){
        navigate("/admin")
      }else {
        navigate("/Envios");
      }
            
      closeModal(); //cierre el modal si todo sale bien
    }catch(err){
      setError("Error al iniciar sesiòn"); 
    }finally{
      setLoading(false);
    }
  };*//*logica real de login */

  return (
    <>
      {/* Fondo oscuro */}
      <div
        className="modal-backdrop fade show"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.8)" }}        
        onClick={()=> closeModal(false)}
      ></div>

      {/* Modal centrado */}
      <div className="modal fade show d-block" tabIndex="-3">
        <div className="modal-dialog d-flex justify-content-center">
          <div className="modal-content"
               style={{ backgroundColor: "#0c0d0cff" }}>

            {/* Header */}
            <div className="modal-header"
                 style={{ backgroundColor: "#142e0dff" }}>
                 <h5 className="modal-title text-white">Inicio de sesión</h5>

                 <button type="button"
                     className="btn-close small"
                     style={{ backgroundColor: "#eee7e4ff" }}
                     onClick={() => closeModal(false)}>
                </button>
            </div>

            {/* Body */}
            <div className="modal-body">
              {error && <div className='alert alert-danger'>{error}</div>}
              <Form className="mx-auto w-75 d-grid gap-3">
                <input
                  type="text"
                  placeholder="Correo Electrónico"
                  className="form-control-sm mb-2 w-60 pe-4 "
                  value={correoElectronico}
                  onChange={(e) => setCorreoElectronico(e.target.value)}
                  />
                <input
                  type="password"
                  className="form-control form-control-sm"
                  placeholder="Contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  />
              </Form>
            </div>

            {/*olvido contraseña */}
            <div className="d-flex justify-content-center mb-2">
              <button
              className="btn btn-link btn-sm"
              onClick={openForgotPassword}>  {/*llama al padre*/}
              ¿olvido contraseña?
              </button>            
            </div>

            {/* Footer */}
            <div
              className="modal-footer"
              style={{ backgroundColor: "#142e0dff" }}>
              <div className="container py-0">
                <div className="row align-items-center">

                  {/* Columna izquierda */}
                  <div className="col d-flex flex-column justify-content-start">
                    <div className=" text-white small">
                      ¿No estás registrado?{" "}
                      </div>
                      <div className="w-100">
                      <button
                        className="btn btn-link btn-sm p-0 text-center"
                        onClick={openRegister}>
                        Registrarse
                      </button>                    
                      </div>
                  </div>

                  {/* Columna derecha */}
                  <div className="col d-flex justify-content-end gap-2">
                    <button
                      className="btn btn-dark btn-sm text-white"
                      onClick={() => closeModal(false)}>                      
                      Cancelar
                    </button>

                    {/*logica para iniciar sesion */}
                    <button
                      className="btn btn-outline-primary btn-sm"
                      style={{ backgroundColor: "#000000ff" }}
                      onClick={handleLogin}
                      disabled={loading}
                      >
                      <i className="bi bi-box-arrow-in-right me-2"></i> 
                      {loading ? "cargando...." : "Iniciar sesión"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}; 
export default ModalInicioSesion;
