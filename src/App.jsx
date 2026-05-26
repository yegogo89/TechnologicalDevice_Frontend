import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/mainLayout.jsx';
import Body from './components/componentsBody/Body';
import Compras from './pages/cliente/Compras';
import Envios from './pages/cliente/Envios';
import Pagos from './pages/cliente/Pagos';
import Productos from './pages/cliente/Productos';
import Inicio from './components/componentHeader/headerMenuClientes/Inicio.jsx';

function App() {
  return (
   <Router>
    <div className="container-fluid px-0">
      <div className="text-white min-vh-100"
        style={{ backgroundColor: '#101610ff'}}>
          
        <Routes>
            <Route element = {<MainLayout/>}>
              <Route path="/" element={<Body/>} />                 
              <Route path="/compras" element={<Compras />} />                       
              <Route path="/envios" element={<Envios />} />                       
              <Route path="/pagos" element={<Pagos />} />
              <Route path="/productos" element={<Productos />} />

              <Route path="/login" element={<body showLogin={false} /> } />            
            </Route>             
        </Routes>
      </div>  
     </div>
    </Router>
  );
}
export default App;