import express from 'express';
import { generarReportePDF } from '../controllers/reporteController.js';
import { verificarToken } from '../middlewares/auth.js';

const router = express.Router();

router.get('/mi-reporte', verificarToken, generarReportePDF);

export default router;