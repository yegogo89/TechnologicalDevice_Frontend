import { Link } from "react-router-dom";

const Inicio = () => {
  return (
    <li className="nav-item  me-lg-3 mb-0 mb-lg-0">
      <Link to="/" className="nav-link text-white d-flex align-items-center"> 
        <span
          className="d-inline-block"
          style={{
            position: "relative",
            paddingBottom: "2px",
          }} // separa línea del texto
          onMouseEnter={(e) => {
            const line = e.currentTarget.querySelector("span.line");
            line.style.width = "100%";
          }}
          onMouseLeave={(e) => {
            const line = e.currentTarget.querySelector("span.line");
            line.style.width = "0";
          }}
        >
          <i className="bi bi-house-door me-1"></i>
          Inicio
          <span 
            className="line"
            style={{
              position: "absolute",
              bottom: "0",
              left: "0",
              height: "2px",
              width: "0",
              backgroundColor: "#0a0a0a93",
              transition: "width 0.3s ease",
            }}
          ></span>
        </span>
      </Link>
    </li>

  );
};
export default Inicio;
