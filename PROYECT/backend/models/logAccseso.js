import { DataTypes } from 'sequelize';
import sequelize from '../config/bd.js';

const LogAcceso = sequelize.define('LogAcceso', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  usuarioId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  ip: {
    type: DataTypes.STRING(45),
    allowNull: false
  },
  browser: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  evento: {
    type: DataTypes.ENUM('ingreso', 'salida'),
    allowNull: false
  },
  fechaHora: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'logs_acceso',
  timestamps: false
});

export default LogAcceso;