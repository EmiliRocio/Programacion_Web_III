import jwt from 'jsonwebtoken';
import { Usuario, LogAcceso } from '../models/index.js';
import { evaluarFuerzaPassword } from '../middlewares/validarPassword.js';
import bcrypt from 'bcryptjs';

// Registrar log de acceso
const registrarLog = async (usuarioId, ip, browser, evento) => {
  try {
    await LogAcceso.create({ usuarioId, ip, browser, evento });
  } catch (error) {
    console.error('Error al registrar log:', error);
  }
};

export const registrar = async (req, res) => {
  try {
    const { nombre, email, password, universidad, carrera, semestre } = req.body;
    
    const existeUsuario = await Usuario.findOne({ where: { email } });
    if (existeUsuario) {
      return res.status(400).json({ success: false, mensaje: 'El email ya está registrado' });
    }
    
    const fuerzaPassword = evaluarFuerzaPassword(password);
    
    const usuario = await Usuario.create({
      nombre, email, password, fuerzaPassword,
      universidad, carrera, semestre, rol: 'estudiante'
    });
    
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    
    // Registrar log de ingreso
    const ip = req.ip || req.connection.remoteAddress;
    const browser = req.headers['user-agent'] || 'Desconocido';
    await registrarLog(usuario.id, ip, browser, 'ingreso');
    
    res.status(201).json({
      success: true,
      mensaje: 'Usuario registrado exitosamente',
      token,
      usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, mensaje: 'Error al registrar usuario', error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const usuario = await Usuario.findOne({ where: { email } });
    if (!usuario || usuario.deletedAt) {
      return res.status(401).json({ success: false, mensaje: 'Credenciales inválidas' });
    }
    
    const passwordValido = await usuario.validarPassword(password);
    if (!passwordValido) {
      return res.status(401).json({ success: false, mensaje: 'Credenciales inválidas' });
    }
    
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    
    // Registrar log de ingreso
    const ip = req.ip || req.connection.remoteAddress;
    const browser = req.headers['user-agent'] || 'Desconocido';
    await registrarLog(usuario.id, ip, browser, 'ingreso');
    
    res.json({
      success: true,
      mensaje: 'Login exitoso',
      token,
      usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol }
    });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error en el login' });
  }
};

export const logout = async (req, res) => {
  try {
    const ip = req.ip || req.connection.remoteAddress;
    const browser = req.headers['user-agent'] || 'Desconocido';
    await registrarLog(req.usuarioId, ip, browser, 'salida');
    res.json({ success: true, mensaje: 'Sesión cerrada exitosamente' });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al cerrar sesión' });
  }
};

export const perfil = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.usuarioId, {
      attributes: { exclude: ['password'] }
    });
    res.json({ success: true, usuario });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al obtener perfil' });
  }
};