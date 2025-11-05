import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import TipoTallerList from "./components/TipoTallerList";
import TallerList from "./components/TallerList";
import './App.css';


function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Inicio</Link> | <Link to="/tipo-talleres">Tipos</Link> | <Link to="/talleres">Talleres</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Bienvenido al sistema de talleres</h1>} />
        <Route path="/tipo-talleres" element={<TipoTallerList />} />
        <Route path="/talleres" element={<TallerList />} />
      </Routes>
    </Router>
  );
}

export default App;
