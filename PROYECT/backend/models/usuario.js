import { DataTypes } from 'sequelize';
import sequelize from '../config/bd.js';
import bcrypt from 'bcryptjs';

const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'El nombre es obligatorio' }
    }
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: { msg: 'Email inválido' }
    }
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  rol: {
    type: DataTypes.ENUM('estudiante', 'admin'),
    defaultValue: 'estudiante'
  },
  universidad: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  carrera: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  semestre: {
    type: DataTypes.INTEGER,
    validate: { min: 1, max: 12 }
  },
  fuerzaPassword: {
    type: DataTypes.ENUM('débil', 'intermedio', 'fuerte'),
    allowNull: true
  },
  deletedAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'usuarios',
  timestamps: true,
  paranoid: true
});

// Encriptar password antes de guardar
Usuario.beforeCreate(async (usuario) => {
  if (usuario.password) {
    usuario.password = await bcrypt.hash(usuario.password, 10);
  }
});

Usuario.beforeUpdate(async (usuario) => {
  if (usuario.changed('password')) {
    usuario.password = await bcrypt.hash(usuario.password, 10);
  }
});

// Método para comparar password
Usuario.prototype.validarPassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

export default Usuario;