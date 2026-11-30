const express = require('express');
const path = require('path');

const app = express();
const PUERTO = 3000;

// Recibir datos en formato JSON
app.use(express.json());


app.use(express.static(path.join(__dirname, 'Public')));


const menu = [
    {
        id: 1,
        nombre: 'Café Latte',
        descripcion: 'Café con leche cremosa.',
        precio: 2.50,
        categoria: 'Café',
        imagen: 'Imagenes/Cafe latte.png'
    },
    {
        id: 2,
        nombre: 'Chocolate caliente',
        descripcion: 'Chocolate caliente y cremoso.',
        precio: 3.00,
        categoria: 'Bebidas',
        imagen: 'Imagenes/Chocolate.png'
    },
    {
        id: 3,
        nombre: 'Frappé',
        descripcion: 'Bebida fría y refrescante.',
        precio: 3.50,
        categoria: 'Bebidas frías',
        imagen: 'Imagenes/Frappé.png'
    },
    {
        id: 4,
        nombre: 'Croissant',
        descripcion: 'Croissant recién horneado.',
        precio: 2.50,
        categoria: 'Repostería',
        imagen: 'Imagenes/Croissant.jpg'
    },
      
    {
        id: 5,
        nombre: 'Cheesecake',
        descripcion: 'Delicioso cheesecake.',
        precio: 3.50,
        categoria: 'Repostería',
        imagen: 'Imagenes/cheeseCake.jpg'
    }
];

// Mensajes recibidos
const mensajes = [];

// Agregamos el GET
app.get('/api/menu', (req, res) => {
    res.json(menu);
});

// Y el POST
app.post('/api/contacto', (req, res) => {

    

    const { nombre, correo, mensaje } = req.body;


    if (
        typeof nombre !== 'string' ||
        typeof correo !== 'string' ||
        typeof mensaje !== 'string' ||
        !nombre.trim() ||
        !correo.trim() ||
        !mensaje.trim() ||
        !correo.includes('@')
    ) {
        return res.status(400).json({
            error: 'Por favor, completa todos los campos con datos válidos.'
        });
    }

    // Guarda el mensaje
    const nuevoMensaje = {
        id: mensajes.length + 1,
        nombre: nombre.trim(),
        correo: correo.trim(),
        mensaje: mensaje.trim()
    };

    mensajes.push(nuevoMensaje);

    console.log('Nuevo mensaje recibido:', nuevoMensaje);

    res.status(201).json({
        texto: '¡Listo! Su mensaje se ha enviado con éxito.'
    });
});

// GET
app.get('/api/mensajes', (req, res) => {
    res.json(mensajes);
});

// Iniciar el servidor
app.listen(PUERTO, () => {
    console.log(`Servidor listo en http://localhost:${PUERTO}`);
});