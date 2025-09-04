import express from 'express';
import UsuarioCrearDto from '../dtos/UsuarioCrearDto.js';
import UsuarioActualizarDto from '../dtos/UsuarioActualizarDto.js';
import UsuarioRespuestaDto from '../dtos/UsuarioRespuestaDto.js';
import Usuario from '../modelos/Usuario.js';

const router = express.Router();

// Crear usuario
router.post('/', async (req, res) => {
    try {
        const usuarioDto = new UsuarioCrearDto(req.body);
        const usuario = new Usuario(usuarioDto);
        
        const coleccion = req.db.collection(Usuario.getNombreColeccion());
        const resultado = await coleccion.insertOne(usuario);
        
        const usuarioCreado = await coleccion.findOne({ _id: resultado.insertedId });
        const respuesta = new UsuarioRespuestaDto(usuarioCreado);
        
        res.status(201).json({
            mensaje: 'Usuario creado exitosamente',
            datos: respuesta
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al crear usuario',
            error: error.message
        });
    }
});

// Obtener todos los usuarios
router.get('/', async (req, res) => {
    try {
        const coleccion = req.db.collection(Usuario.getNombreColeccion());
        const usuarios = await coleccion.find({}).toArray();
        
        const respuesta = usuarios.map(usuario => new UsuarioRespuestaDto(usuario));
        
        res.json({
            mensaje: 'Usuarios obtenidos exitosamente',
            datos: respuesta
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener usuarios',
            error: error.message
        });
    }
});

// Obtener usuario por ID
router.get('/:id', async (req, res) => {
    try {
        const { ObjectId } = await import('mongodb');
        const coleccion = req.db.collection(Usuario.getNombreColeccion());
        const usuario = await coleccion.findOne({ _id: new ObjectId(req.params.id) });
        
        if (!usuario) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }
        
        const respuesta = new UsuarioRespuestaDto(usuario);
        
        res.json({
            mensaje: 'Usuario obtenido exitosamente',
            datos: respuesta
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener usuario',
            error: error.message
        });
    }
});

// Actualizar usuario
router.put('/:id', async (req, res) => {
    try {
        const { ObjectId } = await import('mongodb');
        const usuarioDto = new UsuarioActualizarDto(req.body);
        
        const coleccion = req.db.collection(Usuario.getNombreColeccion());
        const resultado = await coleccion.updateOne(
            { _id: new ObjectId(req.params.id) },
            { 
                $set: { 
                    ...usuarioDto,
                    fechaActualizacion: new Date()
                }
            }
        );
        
        if (resultado.matchedCount === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }
        
        const usuarioActualizado = await coleccion.findOne({ _id: new ObjectId(req.params.id) });
        const respuesta = new UsuarioRespuestaDto(usuarioActualizado);
        
        res.json({
            mensaje: 'Usuario actualizado exitosamente',
            datos: respuesta
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar usuario',
            error: error.message
        });
    }
});

// Eliminar usuario
router.delete('/:id', async (req, res) => {
    try {
        const { ObjectId } = await import('mongodb');
        const coleccion = req.db.collection(Usuario.getNombreColeccion());
        const resultado = await coleccion.deleteOne({ _id: new ObjectId(req.params.id) });
        
        if (resultado.deletedCount === 0) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }
        
        res.json({
            mensaje: 'Usuario eliminado exitosamente'
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar usuario',
            error: error.message
        });
    }
});

export default router;
