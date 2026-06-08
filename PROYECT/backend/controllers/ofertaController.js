import { Oferta, Habilidad } from '../models/index.js';

export const obtenerMisOfertas = async (req, res) => {
  try {
    const ofertas = await Oferta.findAll({
      where: { usuarioId: req.usuarioId },
      include: [
        { model: Habilidad, as: 'habilidadOfrecida' },
        { model: Habilidad, as: 'habilidadDeseada' }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: ofertas });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al obtener ofertas' });
  }
};

export const crearOferta = async (req, res) => {
  try {
    const { habilidadOfrecidaId, habilidadDeseadaId, disponibilidad } = req.body;
    
    const oferta = await Oferta.create({
      habilidadOfrecidaId, habilidadDeseadaId,
      disponibilidad: JSON.stringify(disponibilidad),
      usuarioId: req.usuarioId, estado: 'activa'
    });
    
    res.status(201).json({ success: true, mensaje: 'Oferta creada', data: oferta });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al crear oferta' });
  }
};

export const eliminarOferta = async (req, res) => {
  try {
    const { id } = req.params;
    const oferta = await Oferta.findOne({ where: { id, usuarioId: req.usuarioId } });
    
    if (!oferta) {
      return res.status(404).json({ success: false, mensaje: 'Oferta no encontrada' });
    }
    
    await oferta.destroy(); // Eliminación lógica
    res.json({ success: true, mensaje: 'Oferta eliminada' });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al eliminar oferta' });
  }
};