import { useState } from "react";
import Form from 'react-bootstrap/Form';
import axios from "axios";


const ModalRegistro = ({ closeModal }) => {
  
  // estados para los input 
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [cedula, setCedula] = useState("");
  const [contacto, setContacto] = useState("");
  const [correoElectronico, setCorreoElectronico] = useState("");
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false);
  const [confirmarPassword, setConfirmarPassword] = useState("")
  const [error, setError] = useState("") //mensaje de error

  const handleSubmit = async (e) => {
    e.preventDefault(); // evita que la pagina se recargue 

    //limpia el error previo
      setError("");

    // validaciones 
  if(!nombre.trim()){ return setError("el nombre es obligatorio");}

  if(!apellido.trim()){ return setError("el apellido es obligatorio");}

  if(!cedula.trim()){ return setError("la cedula es obligatoria");}

  if(!/^\d+$/.test(cedula)){
    return setError("la cedula solo debe contener números");}

  if (cedula.length !== 10) { return setError("la cedula debe tener 10 digitos"); }

  if(!contacto.trim()){ return setError("el numero de contacto es obligatorio");}

  if(!correoElectronico.trim() || !correoElectronico.includes("@"))
    {return setError("el Correo Electronico es obligatorio y debe ser valido");}

  if(!password.trim() || password.length < 7){
    setError("el password  es obligatorio y debe conteneer al menos 7 caracteres"); }

  if(confirmarPassword !== password || confirmarPassword.length < 7){
    return setError("las contraseñas no coinciden y el numero de caracters debe ser mayor a 7");}

  try { 
    const response = await axios.post(
      "http://localhost:8080/api/usuarios/register", 
      {nombre, 
        apellido, 
        cedula, 
        contacto, 
        correoElectronico, 
        password
      } 
    );
    console.log(response.data);
    alert("Registro exitoso");
    closeModal(true);
     }
      catch(error) {
        console.error(error);  
        // el servidor responde con un error 400 o 500, se muestra el mensaje del servidor
        if (error.response){
          setError(error.response.data?.message || "Error en el servidor");
          alert("Error en el servidor");
        }
        else if (error.request) {
          setError("No se pudo conectar al servidor");
          alert("No se pudo conectar al servidor");
        }
        else {
          setError("Error desconocido");
          alert("Error desconocido");
        }
      
    }
  }
  return (
    <>
      {/* Fondo oscuro */}
      <div
        className="modealRegistro modal-backdrop"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.8)" }}
        onClick={() => closeModal(false)}
      ></div>
      {/* Modal centrado */}
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog d-flex justify-content-center">
          <div
            className="modal-content"
            style={{ backgroundColor: "#111811ff" }}
          >
            {/* Header nombre del formulario y "X" cierre del modal*/}
            <div
              className="modal-header"
              style={{ backgroundColor: "#142e0dff" }}
            >
              <h5 className="modal-title text-white">Formulario de registro</h5>

              {/*boton de cirre "X"*/}
              <button
                type="button"
                className="btn-close small"
                style={{ backgroundColor: "#f0e4e5ff" }}
                onClick={() => closeModal(true)}
              ></button>
            </div>

            {/* Body */}
            <div className="modal-body">
              <Form onSubmit={handleSubmit}
                className="mx-auto w-73 small ms-5">

                <input
                  type="text"
                  className="form-control-sm mb-2 w-60 pe-4"                  
                  required                
                  value={nombre}
                  placeholder = "Nombre"
                  onChange={(e) => setNombre(e.target.value)}
                />

                <input
                  type="text"
                  placeholder="Apellido"
                  className="form-control-sm mb-2 w-60 pe-4"
                  value={apellido}
                  onChange={(e) => setApellido(e.target.value)}/>

                <input
                  type="text"
                  placeholder="Cedula"
                  className="form-control-sm mb-2 w-60 pe-4"
                  value={cedula}
                  onChange={(e) => setCedula(e.target.value)}                  
                />

                <input
                  type="text"
                  placeholder="Contacto"
                  className="form-control-sm mb-2 w-60 pe-4"
                  value={contacto}
                  onChange={(e) => setContacto(e.target.value)}
                
                />
                <input
                  type="text"
                  placeholder="Correo Electrónico"
                  className="form-control-sm mb-2 w-60 pe-4 "
                  value={correoElectronico}
                  onChange={(e) => setCorreoElectronico(e.target.value)}
                  
                />
               <div className="position-relative d-inline-block ">
                 <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Contraseña"
                    className="form-control-sm mb-2 w-60 pe-4"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  <i
                    className="bi bi-eye position-absolute top-50 translate-middle-y end-0 me-2 "
                    onMouseDown={() => setShowPassword(true)}
                    onMouseUp={() => setShowPassword(false)}
                    onMouseLeave={() => setShowPassword(false)}
                    onTouchStart={() => setShowPassword(true)}
                    onTouchEnd={() => setShowPassword(false)}
                  ></i>
               </div>

                <div className="position-relative d-inline-block ">
                 <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Confirmar Contraseña"
                    className="form-control-sm mb-2 w-60 pe-4"
                    value={confirmarPassword}
                    onChange={(e) => setConfirmarPassword(e.target.value)}
                  />

                  <i
                    className="bi bi-eye position-absolute top-50 translate-middle-y end-0 me-2 "
                    onMouseDown={() => setShowPassword(true)}
                    onMouseUp={() => setShowPassword(false)}
                    onMouseLeave={() => setShowPassword(false)}
                    onTouchStart={() => setShowPassword(true)}
                    onTouchEnd={() => setShowPassword(false)}
                  ></i>
               </div>        

                {error && <p className="text-danger">{error}</p>}                
              </Form>
            </div>

            {/* Footer */}
            <div
              className="modal-footer"
              style={{ backgroundColor: "#142e0dff" }}>

              <button              
                className="btn btn-dark btn-sm text-white"
                onClick={() => closeModal(false)}>
                Cancelar
              </button>

              {/* logica para enviar los datos del formulario a la BD */}
              <button
                type="submit"
                className="btn btn-outline-primary btn-sm"
                style={{ backgroundColor: "#000000ff" }}
                onClick={handleSubmit}>
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Guardar
              </button>
            </div>
          </div>
        </div>
      </div> 
    </>
  );
};
export default ModalRegistro;
