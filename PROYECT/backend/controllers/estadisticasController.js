import { Habilidad, Oferta, Sesion } from '../models/index.js';
import { sequelize } from '../models/index.js';
import { Op } from 'sequelize';

export const obtenerEstadisticasUsuario = async (req, res) => {
  try {
    const { usuarioId } = req;
    
    const totalHabilidades = await Habilidad.count({ where: { usuarioId } });
    const totalOfertas = await Oferta.count({ where: { usuarioId } });
    const sesionesComoSolicitante = await Sesion.count({ where: { solicitanteId: usuarioId } });
    const sesionesComoProveedor = await Sesion.count({ where: { proveedorId: usuarioId } });
    
    res.json({
      success: true,
      data: { totalHabilidades, totalOfertas, sesionesComoSolicitante, sesionesComoProveedor }
    });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al obtener estadísticas' });
  }
};

export const obtenerEstadisticasGlobales = async (req, res) => {
  try {
    const habilidadesPorCategoria = await Habilidad.findAll({
      attributes: ['categoria', [sequelize.fn('COUNT', sequelize.col('id')), 'total']],
      group: ['categoria']
    });
    
    res.json({ success: true, data: { habilidadesPorCategoria } });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al obtener estadísticas globales' });
  }
};