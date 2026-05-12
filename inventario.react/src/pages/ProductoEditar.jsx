import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { actualizarProducto, obtenerProducto } from '../api/productos.js';
import ProductoForm from './ProductoForm.jsx';

export default function ProductoEditar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    obtenerProducto(id)
      .then((data) => {
        setProducto(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, [id]);

  const handleGuardar = async (datos) => {
    setEnviando(true);
    setError(null);
    try {
      await actualizarProducto(id, datos);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  if (cargando) {
    return <div className="alert alert-secondary">Cargando producto...</div>;
  }

  if (error && !producto) {
    return <div className="alert alert-danger">No se pudo cargar el producto: {error}</div>;
  }

  return (
    <>
      {error && <div className="alert alert-danger">{error}</div>}
      <ProductoForm
        titulo={`Editar producto #${id}`}
        inicial={producto}
        onGuardar={handleGuardar}
        enviando={enviando}
      />
    </>
  );
}
