import express from 'express';
import { MongoClient } from 'mongodb';
import 'dotenv/config';
import usuarioRuta from './rutas/usuario.ruta.js';
import reclamoRuta from './rutas/reclamo.ruta.js';

const app = express();

// Middleware para archivos estáticos
app.use(express.static('./public'));

// Middleware para parsear JSON
app.use(express.json());

// Conectar a MongoDB
const cliente = new MongoClient(process.env.MONGODB_URI);
await cliente.connect();

const baseDatos = cliente.db(process.env.DATABASE_NAME);

// Middleware para pasar la base de datos a las rutas
app.use((req, res, next) => {
    req.db = baseDatos;
    next();
});

// Rutas
app.use('/api/usuarios', usuarioRuta);
app.use('/api/reclamos', reclamoRuta);

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API de Sistema de Reclamos de Servicios Públicos',
        version: '1.0.0',
        endpoints: {
            usuarios: '/api/usuarios',
            reclamos: '/api/reclamos'
        }
    });
});

// Middleware para manejar rutas no encontradas
app.use('*', (req, res) => {
    res.status(404).json({
        mensaje: 'Ruta no encontrada',
        ruta: req.originalUrl
    });
});

// Middleware para manejo de errores
app.use((error, req, res, next) => {
    console.error('Error:', error);
    res.status(500).json({
        mensaje: 'Error interno del servidor',
        error: error.message
    });
});

// Iniciar servidor
app.listen({
    port: process.env.APP_PORT,
    hostname: process.env.APP_HOSTNAME
}, () => {
    console.log('Servidor iniciado exitosamente');
    console.log(`Ejecutándose en ${process.env.APP_HOSTNAME}:${process.env.APP_PORT}`);
    console.log(`Base de datos: ${process.env.DATABASE_NAME}`);
});
