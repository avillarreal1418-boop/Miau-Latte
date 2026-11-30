import { useEffect, useState } from 'react';
import './App.css';

function App() {
  // Guarda los productos recibidos desde la API de Express.
  const [productos, setProductos] = useState([]);

  // Controla el estado de carga del menú.
  const [cargando, setCargando] = useState(true);

  // Guarda los errores que ocurran al consultar la API.
  const [error, setError] = useState('');

  // Consulta el menú cuando se carga el componente.
  useEffect(() => {
    fetch('/api/menu')
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No se pudo obtener el menú.');
        }

        return respuesta.json();
      })
      .then((datos) => {
        // Guarda los productos que envía el servidor.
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

  // Muestra un mensaje mientras se carga la información.
  if (cargando) {
    return <p className="mensaje">Cargando nuestro menú...</p>;
  }

  // Informa si ocurre un error.
  if (error) {
    return <p className="mensaje error" role="alert">{error}</p>;
  }

  return (
    <main className="pagina-menu">
      <header className="encabezado">
        <p className="subtitulo">CAFÉ, POSTRES Y GATITOS</p>
        <h1>Miau &amp; Latte</h1>
        <p>Un rincón acogedor para disfrutar algo delicioso.</p>
      </header>

      <section className="seccion-menu">
        <h2>Nuestro menú</h2>
        <p className="descripcion-menu">
          Descubre tus favoritos preparados con mucho cariño.
        </p>

        <div className="rejilla-productos">
          {productos.map((producto) => (
            <article className="tarjeta-producto" key={producto.id}>
              <img
                className="imagen-producto"
                src={`http://localhost:3000/${producto.imagen}`}
                alt={producto.nombre}
                onError={(evento) => {
                  evento.currentTarget.style.display = 'none';
                }}
              />

              <div className="contenido-tarjeta">
                <span className="categoria">{producto.categoria}</span>
                <h3>{producto.nombre}</h3>
                <p>{producto.descripcion}</p>

                <div className="pie-tarjeta">
                  <span className="precio">
                    ${Number(producto.precio).toFixed(2)}
                  </span>
                  <span className="detalle">Hecho con cariño ♥</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="pie-pagina">
        © 2026 Miau &amp; Latte - Cafetería de Gatos
      </footer>
    </main>
  );
}

export default App;