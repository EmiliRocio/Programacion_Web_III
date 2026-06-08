import { DataTypes } from 'sequelize';
import sequelize from '../config/bd.js';

const Habilidad = sequelize.define('Habilidad', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'El nombre de la habilidad es obligatorio' }
    }
  },
  categoria: {
    type: DataTypes.ENUM('matematicas', 'programacion', 'idiomas', 'ciencias', 'humanidades', 'arte', 'deporte', 'otro'),
    defaultValue: 'otro'
  },
  nivel: {
    type: DataTypes.ENUM('basico', 'intermedio', 'avanzado'),
    defaultValue: 'intermedio'
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  usuarioId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  deletedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'habilidades',
  timestamps: true,
  paranoid: true
});

export default Habilidad;