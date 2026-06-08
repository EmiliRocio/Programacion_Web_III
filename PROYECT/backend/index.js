import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { conectarDB } from './config/bd.js';
import authRoutes from './routes/authRoutes.js';
import habilidadRoutes from './routes/habilidadRoutes.js';
import ofertaRoutes from './routes/ofertaRoutes.js';
import estadisticasRoutes from './routes/estadisticasRoutes.js';
import reporteRoutes from './routes/reporteRoutes.js';
import logRoutes from './routes/logRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conectar a BD
conectarDB();

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/habilidades', habilidadRoutes);
app.use('/api/ofertas', ofertaRoutes);
app.use('/api/estadisticas', estadisticasRoutes);
app.use('/api/reportes', reporteRoutes);
app.use('/api/logs', logRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ mensaje: 'API Trueque de Habilidades funcionando' });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});