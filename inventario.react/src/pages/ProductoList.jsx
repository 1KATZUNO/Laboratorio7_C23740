import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { eliminarProducto, listarProductos } from '../api/productos.js';

export default function ProductoList() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');

  const cargar = () => {
    setCargando(true);
    listarProductos()
      .then((data) => {
        setProductos(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  };

  useEffect(cargar, []);

  const filtrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    if (!termino) return productos;
    return productos.filter(
      (p) =>
        p.nombre.toLowerCase().includes(termino) ||
        p.categoria.toLowerCase().includes(termino)
    );
  }, [productos, busqueda]);

  const formatCRC = (valor) =>
    new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC' }).format(valor);

  const handleEliminar = async (id, nombre) => {
    if (!window.confirm(`¿Eliminar el producto "${nombre}"?`)) return;
    try {
      await eliminarProducto(id);
      cargar();
    } catch (err) {
      alert(`No se pudo eliminar: ${err.message}`);
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">Catálogo de productos</h1>
        <Link to="/crear" className="btn btn-primary">Nuevo producto</Link>
      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Buscar por nombre o categoría..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {cargando && (
        <div className="alert alert-secondary">Cargando productos...</div>
      )}

      {error && (
        <div className="alert alert-danger">
          <strong>Error al consultar la API:</strong> {error}
          <div className="small mt-2">
            Asegúrese de que <code>Inventario.SI</code> esté corriendo y de que la URL <code>VITE_API_URL</code> en
            <code> .env</code> apunte correctamente.
          </div>
        </div>
      )}

      {!cargando && !error && filtrados.length === 0 && (
        <div className="alert alert-info">No hay productos que coincidan.</div>
      )}

      {!cargando && !error && filtrados.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle bg-white shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>{p.categoria}</td>
                  <td>{formatCRC(p.precio)}</td>
                  <td>
                    <span className={`badge ${p.stock > 0 ? 'bg-success' : 'bg-secondary'}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="text-end tabla-acciones">
                    <Link to={`/editar/${p.id}`} className="btn btn-sm btn-outline-primary me-2">
                      Editar
                    </Link>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleEliminar(p.id, p.nombre)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
