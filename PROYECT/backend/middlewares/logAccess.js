import { LogAcceso } from '../models/index.js';

export const registrarLog = async (usuarioId, ip, browser, evento) => {
  try {
    await LogAcceso.create({
      usuarioId,
      ip,
      browser,
      evento,
      fechaHora: new Date()
    });
  } catch (error) {
    console.error('Error al registrar log:', error);
  }
};

export const logIngreso = async (req, usuarioId) => {
  const ip = req.ip || req.connection.remoteAddress;
  const browser = req.headers['user-agent'] || 'Desconocido';
  await registrarLog(usuarioId, ip, browser, 'ingreso');
};

export const logSalida = async (req, usuarioId) => {
  const ip = req.ip || req.connection.remoteAddress;
  const browser = req.headers['user-agent'] || 'Desconocido';
  await registrarLog(usuarioId, ip, browser, 'salida');
};