import jwt from 'jsonwebtoken';
import { Usuario } from '../models/index.js';

export const verificarToken = async (req, res, next) => {
  const token = req.header('x-auth-token');
  
  if (!token) {
    return res.status(401).json({
      success: false,
      mensaje: 'No hay token, acceso denegado'
    });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const usuario = await Usuario.findByPk(decoded.id);
    
    if (!usuario || usuario.deletedAt) {
      return res.status(401).json({
        success: false,
        mensaje: 'Usuario no válido'
      });
    }
    
    req.usuario = usuario;
    req.usuarioId = usuario.id;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      mensaje: 'Token inválido'
    });
  }
};

export const verificarAdmin = (req, res, next) => {
  if (req.usuario.rol !== 'admin') {
    return res.status(403).json({
      success: false,
      mensaje: 'Acceso denegado, se requiere rol de administrador'
    });
  }
  next();
};