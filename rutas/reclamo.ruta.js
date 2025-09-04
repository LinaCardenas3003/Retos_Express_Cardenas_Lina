import express from 'express';
import ReclamoCrearDto from '../dtos/ReclamoCrearDto.js';
import ReclamoActualizarDto from '../dtos/ReclamoActualizarDto.js';
import ReclamoEstadoActualizarDto from '../dtos/ReclamoEstadoActualizarDto.js';
import ReclamoRespuestaDto from '../dtos/ReclamoRespuestaDto.js';
import Reclamo from '../modelos/Reclamo.js';

const router = express.Router();

// Crear reclamo
router.post('/', async (req, res) => {
    try {
        const reclamoDto = new ReclamoCrearDto(req.body);
        const reclamo = new Reclamo(reclamoDto);
        
        const coleccion = req.db.collection(Reclamo.getNombreColeccion());
        const resultado = await coleccion.insertOne(reclamo);
        
        const reclamoCreado = await coleccion.findOne({ _id: resultado.insertedId });
        const respuesta = new ReclamoRespuestaDto(reclamoCreado);
        
        res.status(201).json({
            mensaje: 'Reclamo creado exitosamente',
            datos: respuesta
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al crear reclamo',
            error: error.message
        });
    }
});

// Obtener todos los reclamos
router.get('/', async (req, res) => {
    try {
        const coleccion = req.db.collection(Reclamo.getNombreColeccion());
        const reclamos = await coleccion.find({}).toArray();
        
        const respuesta = reclamos.map(reclamo => new ReclamoRespuestaDto(reclamo));
        
        res.json({
            mensaje: 'Reclamos obtenidos exitosamente',
            datos: respuesta
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener reclamos',
            error: error.message
        });
    }
});

// Obtener reclamo por ID
router.get('/:id', async (req, res) => {
    try {
        const { ObjectId } = await import('mongodb');
        const coleccion = req.db.collection(Reclamo.getNombreColeccion());
        const reclamo = await coleccion.findOne({ _id: new ObjectId(req.params.id) });
        
        if (!reclamo) {
            return res.status(404).json({
                mensaje: 'Reclamo no encontrado'
            });
        }
        
        const respuesta = new ReclamoRespuestaDto(reclamo);
        
        res.json({
            mensaje: 'Reclamo obtenido exitosamente',
            datos: respuesta
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener reclamo',
            error: error.message
        });
    }
});

// Obtener reclamos por usuario
router.get('/usuario/:idUsuario', async (req, res) => {
    try {
        const coleccion = req.db.collection(Reclamo.getNombreColeccion());
        const reclamos = await coleccion.find({ idUsuario: req.params.idUsuario }).toArray();
        
        const respuesta = reclamos.map(reclamo => new ReclamoRespuestaDto(reclamo));
        
        res.json({
            mensaje: 'Reclamos del usuario obtenidos exitosamente',
            datos: respuesta
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener reclamos del usuario',
            error: error.message
        });
    }
});

// Actualizar reclamo completo
router.put('/:id', async (req, res) => {
    try {
        const { ObjectId } = await import('mongodb');
        const reclamoDto = new ReclamoActualizarDto(req.body);
        
        const coleccion = req.db.collection(Reclamo.getNombreColeccion());
        const resultado = await coleccion.updateOne(
            { _id: new ObjectId(req.params.id) },
            { 
                $set: { 
                    ...reclamoDto,
                    fechaActualizacion: new Date()
                }
            }
        );
        
        if (resultado.matchedCount === 0) {
            return res.status(404).json({
                mensaje: 'Reclamo no encontrado'
            });
        }
        
        const reclamoActualizado = await coleccion.findOne({ _id: new ObjectId(req.params.id) });
        const respuesta = new ReclamoRespuestaDto(reclamoActualizado);
        
        res.json({
            mensaje: 'Reclamo actualizado exitosamente',
            datos: respuesta
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar reclamo',
            error: error.message
        });
    }
});

// Actualizar solo el estado del reclamo (para operadores)
router.patch('/:id/estado', async (req, res) => {
    try {
        const { ObjectId } = await import('mongodb');
        const estadoDto = new ReclamoEstadoActualizarDto(req.body);
        
        const coleccion = req.db.collection(Reclamo.getNombreColeccion());
        const resultado = await coleccion.updateOne(
            { _id: new ObjectId(req.params.id) },
            { 
                $set: { 
                    estado: estadoDto.estado,
                    fechaActualizacion: new Date()
                }
            }
        );
        
        if (resultado.matchedCount === 0) {
            return res.status(404).json({
                mensaje: 'Reclamo no encontrado'
            });
        }
        
        const reclamoActualizado = await coleccion.findOne({ _id: new ObjectId(req.params.id) });
        const respuesta = new ReclamoRespuestaDto(reclamoActualizado);
        
        res.json({
            mensaje: 'Estado del reclamo actualizado exitosamente',
            datos: respuesta
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar estado del reclamo',
            error: error.message
        });
    }
});

// Eliminar reclamo
router.delete('/:id', async (req, res) => {
    try {
        const { ObjectId } = await import('mongodb');
        const coleccion = req.db.collection(Reclamo.getNombreColeccion());
        const resultado = await coleccion.deleteOne({ _id: new ObjectId(req.params.id) });
        
        if (resultado.deletedCount === 0) {
            return res.status(404).json({
                mensaje: 'Reclamo no encontrado'
            });
        }
        
        res.json({
            mensaje: 'Reclamo eliminado exitosamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar reclamo',
            error: error.message
        });
    }
});

export default router;
