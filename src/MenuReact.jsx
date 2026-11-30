
import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

// Componente de React que consulta y muestra el menú de la cafetería.
function MenuReact() {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    // Obtiene los productos desde la API del servidor.
    useEffect(() => {
        fetch('/api/menu')
            .then((respuesta) => {
                if (!respuesta.ok) {
                    throw new Error('No se pudo cargar el menú.');
                }

                return respuesta.json();
            })
            .then((datos) => {
                setProductos(datos);
            })
            .catch((error) => {
                console.error('Error al cargar el menú:', error);
                setError('No se pudo cargar el menú. Intenta nuevamente.');
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return <p className="col-12">Cargando nuestro menú...</p>;
    }

    if (error) {
        return <p className="col-12 text-danger" role="alert">{error}</p>;
    }

    // Crea una tarjeta por cada producto recibido de la API.
    return productos.map((producto) => (
        <article
            className="col-12 col-md-6 col-lg-4 px-3 mb-4"
            key={producto.id}
        >
            <div className="card producto h-100 shadow-sm">
                {producto.imagen && (
                    <img
                        src={`/${producto.imagen}`}
                        className="card-img-top"
                        alt={producto.nombre}
                    />
                )}

                <div className="card-body d-flex flex-column">
                    <h2 className="card-title h5">{producto.nombre}</h2>
                    <p className="card-text">{producto.descripcion}</p>

                    <p className="precio mt-auto mb-0">
                        <strong>Precio:</strong>{' '}
                        ${Number(producto.precio).toFixed(2)}
                    </p>

                    <button
                        type="button"
                        className="btn btn-outline-primary btn-sm mt-3"
                        data-bs-toggle="modal"
                        data-bs-target="#modalProducto"
                        data-nombre={producto.nombre}
                        data-descripcion={`${producto.descripcion} Precio: $${Number(producto.precio).toFixed(2)}`}
                    >
                        <i className="bi bi-eye me-2"></i>
                        Ver detalle
                    </button>
                </div>
            </div>
        </article>
    ));
}

// Inicia React únicamente cuando encuentra el contenedor del menú.
const contenedor = document.getElementById('react-menu-root');

if (contenedor) {
    createRoot(contenedor).render(<MenuReact />);
}
