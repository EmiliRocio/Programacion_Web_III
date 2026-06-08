import { Habilidad } from '../models/index.js';

export const obtenerMisHabilidades = async (req, res) => {
  try {
    const habilidades = await Habilidad.findAll({
      where: { usuarioId: req.usuarioId },
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: habilidades });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al obtener habilidades' });
  }
};

export const crearHabilidad = async (req, res) => {
  try {
    const { nombre, categoria, nivel, descripcion } = req.body;
    
    const habilidad = await Habilidad.create({
      nombre, categoria, nivel, descripcion, usuarioId: req.usuarioId
    });
    
    res.status(201).json({ success: true, mensaje: 'Habilidad creada', data: habilidad });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al crear habilidad' });
  }
};

export const actualizarHabilidad = async (req, res) => {
  try {
    const { id } = req.params;
    const habilidad = await Habilidad.findOne({ where: { id, usuarioId: req.usuarioId } });
    
    if (!habilidad) {
      return res.status(404).json({ success: false, mensaje: 'Habilidad no encontrada' });
    }
    
    await habilidad.update(req.body);
    res.json({ success: true, mensaje: 'Habilidad actualizada', data: habilidad });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al actualizar habilidad' });
  }
};

export const eliminarHabilidad = async (req, res) => {
  try {
    const { id } = req.params;
    const habilidad = await Habilidad.findOne({ where: { id, usuarioId: req.usuarioId } });
    
    if (!habilidad) {
      return res.status(404).json({ success: false, mensaje: 'Habilidad no encontrada' });
    }
    
    await habilidad.destroy(); // Eliminación lógica
    res.json({ success: true, mensaje: 'Habilidad eliminada' });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al eliminar habilidad' });
  }
};