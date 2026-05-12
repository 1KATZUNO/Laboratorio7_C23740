import { useState } from 'react';

const PRODUCTO_VACIO = { nombre: '', categoria: '', precio: '', stock: '' };

export default function ProductoForm({ inicial, titulo, onGuardar, enviando }) {
  const [producto, setProducto] = useState({ ...PRODUCTO_VACIO, ...inicial });
  const [errores, setErrores] = useState({});

  const handleChange = (campo) => (e) => {
    setProducto((p) => ({ ...p, [campo]: e.target.value }));
  };

  const validar = () => {
    const errs = {};
    if (!producto.nombre || producto.nombre.trim().length < 3) {
      errs.nombre = 'El nombre debe tener al menos 3 caracteres.';
    }
    if (!producto.categoria || producto.categoria.trim().length < 3) {
      errs.categoria = 'La categoría debe tener al menos 3 caracteres.';
    }
    const precio = Number(producto.precio);
    if (Number.isNaN(precio) || precio <= 0) {
      errs.precio = 'El precio debe ser mayor a 0.';
    }
    const stock = Number(producto.stock);
    if (!Number.isInteger(stock) || stock < 0) {
      errs.stock = 'El stock debe ser un entero ≥ 0.';
    }
    setErrores(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar()) return;
    onGuardar({
      ...producto,
      precio: Number(producto.precio),
      stock: Number(producto.stock)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4 mb-4">{titulo}</h2>

        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            type="text"
            className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
            value={producto.nombre}
            onChange={handleChange('nombre')}
            autoComplete="off"
          />
          {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Categoría</label>
          <input
            type="text"
            className={`form-control ${errores.categoria ? 'is-invalid' : ''}`}
            value={producto.categoria}
            onChange={handleChange('categoria')}
            autoComplete="off"
          />
          {errores.categoria && <div className="invalid-feedback">{errores.categoria}</div>}
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Precio (₡)</label>
            <input
              type="number"
              step="0.01"
              className={`form-control ${errores.precio ? 'is-invalid' : ''}`}
              value={producto.precio}
              onChange={handleChange('precio')}
            />
            {errores.precio && <div className="invalid-feedback">{errores.precio}</div>}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Stock</label>
            <input
              type="number"
              step="1"
              min="0"
              className={`form-control ${errores.stock ? 'is-invalid' : ''}`}
              value={producto.stock}
              onChange={handleChange('stock')}
            />
            {errores.stock && <div className="invalid-feedback">{errores.stock}</div>}
          </div>
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary" disabled={enviando}>
            {enviando ? 'Guardando...' : 'Guardar'}
          </button>
          <a href="/" className="btn btn-outline-secondary">Cancelar</a>
        </div>
      </div>
    </form>
  );
}
