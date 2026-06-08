import express from 'express';
import { obtenerMisOfertas, crearOferta, eliminarOferta } from '../controllers/ofertaController.js';
import { verificarToken } from '../middlewares/auth.js';

const router = express.Router();

router.use(verificarToken);

router.get('/mis-ofertas', obtenerMisOfertas);
router.post('/', crearOferta);
router.delete('/:id', eliminarOferta);

export default router;