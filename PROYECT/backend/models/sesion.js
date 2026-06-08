import { DataTypes } from 'sequelize';
import sequelize from '../config/bd.js';

const Sesion = sequelize.define('Sesion', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  ofertaId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  solicitanteId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  proveedorId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  fechaSesion: {
    type: DataTypes.DATE,
    allowNull: false
  },
  duracionMinutos: {
    type: DataTypes.INTEGER,
    defaultValue: 60
  },
  enlaceVideollamada: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  estado: {
    type: DataTypes.ENUM('pendiente', 'aceptada', 'completada', 'cancelada'),
    defaultValue: 'pendiente'
  },
  calificacion: {
    type: DataTypes.INTEGER,
    validate: { min: 1, max: 5 },
    allowNull: true
  },
  comentario: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  deletedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'sesiones',
  timestamps: true,
  paranoid: true
});

export default Sesion;