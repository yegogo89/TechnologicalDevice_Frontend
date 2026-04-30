import { useUser } from "../context/userContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useUser();
  const navigate = useNavigate();

  const handleLoginCliente = () => {
    login({
      name: "Carlos",
      role: "cliente"
    });

    navigate("/");
  };

  const handleLoginAdmin = () => {
    login({
      name: "Admin",
      role: "admin"
    });

    navigate("/admin");
  };

  return (
    <div>
      <h2>Login</h2>

      <button onClick={handleLoginCliente}>
        Entrar como Cliente
      </button>

      <button onClick={handleLoginAdmin}>
        Entrar como Admin
      </button>
    </div>
  );
};

export default Login;
