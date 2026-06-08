import express from 'express';
import { body } from 'express-validator';
import { obtenerMisHabilidades, crearHabilidad, actualizarHabilidad, eliminarHabilidad } from '../controllers/habilidadController.js';
import { verificarToken } from '../middlewares/auth.js';
import { validarCampos } from '../middlewares/validarCampos.js';

const router = express.Router();

router.use(verificarToken);

router.get('/mis-habilidades', obtenerMisHabilidades);
router.post('/', [
  body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
  validarCampos
], crearHabilidad);
router.patch('/:id', actualizarHabilidad);
router.delete('/:id', eliminarHabilidad);

export default router;