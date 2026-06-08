import { DataTypes } from 'sequelize';
import sequelize from '../config/bd.js';

const Oferta = sequelize.define('Oferta', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  habilidadOfrecidaId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  habilidadDeseadaId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  usuarioId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  disponibilidad: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  estado: {
    type: DataTypes.ENUM('activa', 'pendiente', 'completada', 'cancelada'),
    defaultValue: 'activa'
  },
  deletedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'ofertas',
  timestamps: true,
  paranoid: true
});

export default Oferta;