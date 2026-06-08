import { Recurso } from '../models/recursoModelo.js';
import { check, validationResult } from 'express-validator';

// Obtener todos los recursos
export const obtenerRecursos = async (req, res) => {
  try {
    const recursos = await Recurso.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.status(200).json({
      success: true,
      data: recursos
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al obtener los recursos',
      error: error.message
    });
  }
};

// Obtener un recurso por ID
export const obtenerRecursoPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const recurso = await Recurso.findByPk(id);
    
    if (!recurso) {
      return res.status(404).json({
        success: false,
        mensaje: 'Recurso no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: recurso
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al obtener el recurso',
      error: error.message
    });
  }
};

// Crear un nuevo recurso
export const crearRecurso = async (req, res) => {
  try {
    const { nombre, descripcion, categoria, estado, ubicacion, contacto, imagen } = req.body;
    
    // Validaciones manuales adicionales
    if (!nombre || nombre.trim() === '') {
      return res.status(400).json({
        success: false,
        mensaje: 'El nombre es obligatorio'
      });
    }
    
    if (!contacto || contacto.trim() === '') {
      return res.status(400).json({
        success: false,
        mensaje: 'El contacto es obligatorio'
      });
    }
    
    const nuevoRecurso = await Recurso.create({
      nombre,
      descripcion,
      categoria,
      estado,
      ubicacion,
      contacto,
      imagen
    });
    
    res.status(201).json({
      success: true,
      mensaje: 'Recurso creado exitosamente',
      data: nuevoRecurso
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al crear el recurso',
      error: error.message
    });
  }
};

// Actualizar un recurso
export const actualizarRecurso = async (req, res) => {
  try {
    const { id } = req.params;
    const recurso = await Recurso.findByPk(id);
    
    if (!recurso) {
      return res.status(404).json({
        success: false,
        mensaje: 'Recurso no encontrado'
      });
    }
    
    await recurso.update(req.body);
    
    res.status(200).json({
      success: true,
      mensaje: 'Recurso actualizado exitosamente',
      data: recurso
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al actualizar el recurso',
      error: error.message
    });
  }
};

// Eliminar un recurso
export const eliminarRecurso = async (req, res) => {
  try {
    const { id } = req.params;
    const recurso = await Recurso.findByPk(id);
    
    if (!recurso) {
      return res.status(404).json({
        success: false,
        mensaje: 'Recurso no encontrado'
      });
    }
    
    await recurso.destroy();
    
    res.status(200).json({
      success: true,
      mensaje: 'Recurso eliminado exitosamente'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al eliminar el recurso',
      error: error.message
    });
  }
};

// Validaciones con express-validator (para usar en rutas)
export const validacionesRecurso = [
  check('nombre').notEmpty().withMessage('El nombre es obligatorio'),
  check('contacto').notEmpty().withMessage('El contacto es obligatorio'),
  check('categoria').optional().isIn(['herramienta', 'libro', 'electrodomestico', 'ropa', 'juguete', 'otro']),
  check('estado').optional().isIn(['disponible', 'prestado', 'donado'])
];