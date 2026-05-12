import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { crearProducto } from '../api/productos.js';
import ProductoForm from './ProductoForm.jsx';

export default function ProductoCrear() {
  const navigate = useNavigate();
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  const handleGuardar = async (producto) => {
    setEnviando(true);
    setError(null);
    try {
      await crearProducto(producto);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      {error && <div className="alert alert-danger">{error}</div>}
      <ProductoForm
        titulo="Nuevo producto"
        inicial={{}}
        onGuardar={handleGuardar}
        enviando={enviando}
      />
    </>
  );
}
