import { Link, NavLink, Route, Routes } from 'react-router-dom';
import ProductoList from './pages/ProductoList.jsx';
import ProductoCrear from './pages/ProductoCrear.jsx';
import ProductoEditar from './pages/ProductoEditar.jsx';

export default function App() {
  return (
    <>
      <nav className="navbar navbar-expand-sm navbar-dark bg-dark mb-4">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Inventario · React
          </Link>
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Productos</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/crear">Nuevo</NavLink>
            </li>
          </ul>
        </div>
      </nav>

      <main className="container pb-5">
        <Routes>
          <Route path="/" element={<ProductoList />} />
          <Route path="/crear" element={<ProductoCrear />} />
          <Route path="/editar/:id" element={<ProductoEditar />} />
        </Routes>
      </main>
    </>
  );
}
