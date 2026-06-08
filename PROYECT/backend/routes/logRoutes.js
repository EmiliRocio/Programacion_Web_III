import express from 'express';
import { obtenerLogs } from '../controllers/logController.js';
import { verificarToken, verificarAdmin } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', verificarToken, verificarAdmin, obtenerLogs);

export default router;