import express from 'express';
import { body } from 'express-validator';
import { registrar, login, logout, perfil } from '../controllers/authController.js';
import { verificarToken } from '../middlewares/auth.js';
import { validarCampos } from '../middlewares/validarCampos.js';

const router = express.Router();

router.post('/registrar', [
  body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
  body('email').isEmail().withMessage('Email inválido'),
  body('password').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  validarCampos
], registrar);

router.post('/login', [
  body('email').isEmail().withMessage('Email inválido'),
  body('password').notEmpty().withMessage('La contraseña es obligatoria'),
  validarCampos
], login);

router.post('/logout', verificarToken, logout);
router.get('/perfil', verificarToken, perfil);

export default router;