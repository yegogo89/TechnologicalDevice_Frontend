import { Link } from "react-router-dom";

const ProductosMenu = () => {
  return (
    <div>
      <li className="nav-item  me-4">
        <Link
          className="nav-link text-white d-flex align-items-center"
          to="/productos"
        >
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
            <i className="bi bi-credit-card me-1"></i>
            Productos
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
    </div>
  );
};
export default ProductosMenu;
