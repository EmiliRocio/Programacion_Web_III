import { LogAcceso, Usuario } from '../models/index.js';

export const obtenerLogs = async (req, res) => {
  try {
    // Solo admin puede ver logs
    if (req.usuario.rol !== 'admin') {
      return res.status(403).json({ success: false, mensaje: 'Acceso denegado' });
    }
    
    const logs = await LogAcceso.findAll({
      include: [{ model: Usuario, attributes: ['nombre', 'email'] }],
      order: [['fechaHora', 'DESC']],
      limit: 100
    });
    
    res.json({ success: true, data: logs });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al obtener logs' });
  }
};