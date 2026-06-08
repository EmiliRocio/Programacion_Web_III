import express from 'express';
import { obtenerEstadisticasUsuario, obtenerEstadisticasGlobales } from '../controllers/estadisticasController.js';
import { verificarToken } from '../middlewares/auth.js';

const router = express.Router();

router.get('/usuario', verificarToken, obtenerEstadisticasUsuario);
router.get('/globales', verificarToken, obtenerEstadisticasGlobales);

export default router;