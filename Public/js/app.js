// Variables del negocio
const nombreNegocio = "Miau & Latte";
let estaAbierta = true;
const precioCafe = 2.50;
let mesasDisponibles = 5;

// Arreglo con los productos del menú
const menu = [
    {
        nombre: "Café Latte",
        precio: 2.50,
        descripcion: "Delicioso café con leche preparado especialmente para ti."
    },
    {
        nombre: "Chocolate caliente",
        precio: 3.00,
        descripcion: "Una bebida cremosa y reconfortante para disfrutar."
    },
    {
        nombre: "Frappé",
        precio: 3.50,
        descripcion: "Refrescante y delicioso, perfecto para cualquier momento."
    }
];

// Función para calcular el total
function calcularTotal(precio, cantidad) {
    return precio * cantidad;
}

// Mostrar información en la consola
console.log("Nombre del negocio:", nombreNegocio);
console.log("¿Está abierta?:", estaAbierta);
console.log("Precio del café:", precioCafe);
console.log("Mesas disponibles:", mesasDisponibles);

console.log("Menú:", menu);

console.log("Total a pagar:", calcularTotal(2.50, 2));


/* DOM y Eventos */
const contacto = document.querySelector('#form-contacto');
const mensaje = document.querySelector('#form-mensaje');
const asunto = document.querySelector('#asunto');
const campoGatos = document.querySelector('#campo-gatos');

// Sonido de confirmación
const sonidoExito = new Audio('audio/Confirmación.mp3');

if (contacto && mensaje) {
    contacto.addEventListener('submit', async (event) => {
        event.preventDefault();

        const botonEnviar = contacto.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        if (!botonEnviar || botonEnviar.disabled) return;

        const campoNombre = document.querySelector('#nombre');
        const campoCorreo = document.querySelector('#correo');
        const campoMensaje = document.querySelector('#mensaje');
        const campoInformacionGatos = document.querySelector('#informacion-gatos');

        if (!campoNombre || !campoCorreo || !campoMensaje) {
            mensaje.textContent = 'No se pudieron encontrar los campos del formulario.';
            mensaje.classList.remove('exito');
            mensaje.classList.add('error');
            return;
        }

        const nombreUsuario = campoNombre.value.trim();
        const correoUsuario = campoCorreo.value.trim();
        const mensajeUsuario = campoMensaje.value.trim();
        const informacionGatos = campoInformacionGatos
            ? campoInformacionGatos.value.trim()
            : '';

        const asuntoSeleccionado = asunto ? asunto.value : '';
        const preferenciaSeleccionada = document.querySelector(
            'input[name="preferencia"]:checked'
        );

       
        // Limpiar estados de validación anteriores
        [campoNombre, campoCorreo, campoMensaje].forEach(campo => {
            campo.classList.remove('campo-error', 'is-invalid', 'is-valid');
        });

        if (campoInformacionGatos) {
            campoInformacionGatos.classList.remove(
                'campo-error', 'is-invalid', 'is-valid'
            );
        }

        // Validar nombre
        if (!nombreUsuario) {
            campoNombre.classList.add('is-invalid');
        } else {
            campoNombre.classList.add('is-valid');
        }

        // Validar correo
        const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoUsuario);

        if (!correoValido) {
            campoCorreo.classList.add('is-invalid');
        } else {
            campoCorreo.classList.add('is-valid');
        }

        // Validar mensaje
        if (!mensajeUsuario) {
            campoMensaje.classList.add('is-invalid');
        } else {
            campoMensaje.classList.add('is-valid');
        }

        // Validar información de gatos
        if (asuntoSeleccionado === 'gatos' && campoInformacionGatos) {
            if (!informacionGatos) {
                campoInformacionGatos.classList.add('is-invalid');
            } else {
                campoInformacionGatos.classList.add('is-valid');
            }
        }

        // Comprobar si hay errores
        if (
            !nombreUsuario ||
            !correoValido ||
            !mensajeUsuario ||
            (asuntoSeleccionado === 'gatos' && !informacionGatos)
        ) {
            mensaje.textContent = 'Revisa los campos marcados.';
            mensaje.classList.remove('exito');
            mensaje.classList.add('error');
            return;
        }

        const textoOriginal = botonEnviar.tagName === 'INPUT'
            ? botonEnviar.value
            : botonEnviar.textContent;

        botonEnviar.disabled = true;

        if (botonEnviar.tagName === 'INPUT') {
            botonEnviar.value = 'Enviando...';
        } else {
            botonEnviar.textContent = 'Enviando...';
        }

        mensaje.textContent = '';
        mensaje.classList.remove('exito', 'error');

        try {
            const respuesta = await fetch('/api/contacto', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    nombre: nombreUsuario,
                    correo: correoUsuario,
                    mensaje: mensajeUsuario
                })
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.error || 'No se pudo enviar el mensaje.'
                );
            }

            let formaContacto = '';

            if (preferenciaSeleccionada?.value === 'correo') {
                formaContacto = ' Le contactaremos por correo electrónico.';
            } else if (preferenciaSeleccionada?.value === 'telefono') {
                formaContacto = ' Le contactaremos por teléfono.';
            }

            mensaje.textContent =
                `¡Listo, ${nombreUsuario}! ${datos.texto}${formaContacto}`;

            mensaje.classList.remove('error');
            mensaje.classList.add('exito');

            // Sonido únicamente si el servidor confirma el envío
            sonidoExito.currentTime = 0;
            sonidoExito.play().catch(() => {
                console.log('No se pudo reproducir el sonido.');
            });

            contacto.reset();

            if (campoInformacionGatos) {
                campoInformacionGatos.classList.remove(
                'campo-error', 'is-invalid', 'is-valid'
            );
        }

            if (asunto && campoGatos) {
                campoGatos.style.display = 'none';
            }

        } catch (error) {
            mensaje.textContent = error.message ||
                'Ocurrió un error al enviar el mensaje.';
            mensaje.classList.remove('exito');
            mensaje.classList.add('error');
            console.error('Error al enviar el formulario:', error);

        } finally {
            botonEnviar.disabled = false;

            if (botonEnviar.tagName === 'INPUT') {
                botonEnviar.value = textoOriginal;
            } else {
                botonEnviar.textContent = textoOriginal;
            }
        }
    });
}

//Botón
const boton = document.querySelector('#boton');

if (boton) {

    boton.addEventListener('click', () => {

        console.log('¡Botón presionado!');
        boton.classList.add('boton');

    });
}

// Cargar los precios desde la API para crear el gráfico.
const canvasPrecios = document.querySelector('#grafico-precios');
console.log('Canvas del gráfico:', canvasPrecios);
console.log('Chart.js disponible:', typeof Chart);

if (canvasPrecios) {
    async function cargarGraficoPrecios() {
        try {
            const respuesta = await fetch('/api/menu');

            if (!respuesta.ok) {
                throw new Error('Error al cargar los precios del menú.');
            }

            const productos = await respuesta.json();

            // Crear el gráfico solamente si Chart.js está disponible.
            if (typeof Chart !== 'undefined') {
                const graficoExistente = Chart.getChart(canvasPrecios);

                // Evitar que se creen gráficos duplicados.
                if (graficoExistente) {
                    graficoExistente.destroy();
                }

                new Chart(canvasPrecios, {
                    type: 'bar',
                    data: {
                        labels: productos.map(producto => producto.nombre),
                        datasets: [{
                            label: 'Precio en dólares ($)',
                            data: productos.map(
                                producto => Number(producto.precio)
                            ),
                            backgroundColor: [
                                '#c98b6b',
                                '#8b5e3c',
                                '#f3dfc8',
                                '#6b4f3f',
                                '#d9a58b'
                            ],
                            borderColor: '#4a3b32',
                            borderWidth: 1
                        }]
                    },
                    options: {
                        responsive: true,
                        plugins: {
                            legend: {
                                display: true
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                title: {
                                    display: true,
                                    text: 'Precio ($)'
                                }
                            }
                        }
                    }
                });
            }
        } catch (error) {
            console.error('Error al cargar el gráfico de precios:', error);
        }
    }

    cargarGraficoPrecios();
}
const modalProducto = document.querySelector('#modalProducto');

if (modalProducto) {
    modalProducto.addEventListener('show.bs.modal', (evento) => {
        const boton = evento.relatedTarget;

        document.querySelector('#modal-titulo').textContent =
            boton.dataset.nombre;

        document.querySelector('#modal-texto').textContent =
            boton.dataset.descripcion;
    });
}


// ==========================================
// MOSTRAR / OCULTAR CAMPO
// ==========================================



if (asunto && campoGatos) {

    function actualizarCampoGatos() {

        if (asunto.value === 'gatos') {

            campoGatos.style.display = 'block';

        } else {

            campoGatos.style.display = 'none';
        }
    }

    actualizarCampoGatos();

    asunto.addEventListener('change', actualizarCampoGatos);
}


/* MENÚ HAMBURGUESA */

const botonMenu = document.querySelector('.menu-toggle');
const navLista = document.querySelector('#nav ul');

if (botonMenu && navLista) {
    botonMenu.addEventListener('click', () => {
        navLista.classList.toggle('activo');

        const abierto = navLista.classList.contains('activo');

        botonMenu.setAttribute('aria-expanded', String(abierto));
        botonMenu.setAttribute(
            'aria-label',
            abierto ? 'Cerrar menú' : 'Abrir menú'
        );
        botonMenu.textContent = abierto ? '✕ Cerrar' : '☰ Menú';
    });
}

/* ----------------------------------------------------------------------
   VIDEO
   ------------------------------------------------------------------- */
const video = document.querySelector('#Video-Latte');
const botonVideo = document.querySelector('.boton-video');

if (video && botonVideo) {
  botonVideo.addEventListener('click', () => {
    if (video.paused) {
      if (video.ended) {
        video.currentTime = 0;
      }

      video.play();
      botonVideo.textContent = '⏸ Pausar video';
    } else {
      video.pause();
      botonVideo.textContent = '▶ Reproducir video';
    }
  });

  video.addEventListener('ended', () => {
    botonVideo.textContent = '▶ Reproducir video';
  });
}

/* ----------------------------------------------------------------------
   MÚSICA DE FONDO 
   ------------------------------------------------------------------- */
const musica = document.querySelector('#Coffe-song');
const botonMusica = document.querySelector('.boton-musica');

if (musica && botonMusica) {
    botonMusica.addEventListener('click', async () => {
        if (musica.paused) {
            try {
                await musica.play();
                botonMusica.textContent = '⏸ Pausar música';
            } catch (error) {
                console.error('Error al reproducir la música:', error);
            }
        } else {
            musica.pause();
            botonMusica.textContent = '▶ Reproducir música';
        }
    });
}

/* ----------------------------------------------------------------------
   SELLO DE PROMOCIÓN (Canvas)
   ------------------------------------------------------------------- */

const canvas = document.querySelector('#sello-promo');

if (canvas) {
    const ctx = canvas.getContext('2d');

    if (ctx) {
        const centroX = canvas.width / 2;
        const centroY = canvas.height / 2;
        const radio = Math.min(centroX, centroY) - 5;

        // Fondo circular
        ctx.fillStyle = '#FFB703';
        ctx.beginPath();
        ctx.arc(centroX, centroY, radio, 0, Math.PI * 2);
        ctx.fill();

        // Texto principal
        ctx.fillStyle = '#0D1B2A';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.font = 'bold 15px sans-serif';
        ctx.fillText('PROMOCIÓN', centroX, centroY - 25);

        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('2x1', centroX, centroY - 8);

        ctx.font = '14px sans-serif';
        ctx.fillText('Viernes', centroX, centroY + 25);
    }
}