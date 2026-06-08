import sequelize from '../config/bd.js';
import Usuario from './Usuario.js';
import Habilidad from './Habilidad.js';
import Oferta from './Oferta.js';
import Sesion from './Sesion.js';
import LogAcceso from './LogAcceso.js';

// Establecer relaciones DESPUÉS de definir los modelos
Usuario.hasMany(Habilidad, { foreignKey: 'usuarioId' });
Habilidad.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Usuario.hasMany(Oferta, { foreignKey: 'usuarioId' });
Oferta.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Habilidad.hasMany(Oferta, { as: 'ofrecida', foreignKey: 'habilidadOfrecidaId' });
Habilidad.hasMany(Oferta, { as: 'deseada', foreignKey: 'habilidadDeseadaId' });
Oferta.belongsTo(Habilidad, { as: 'habilidadOfrecida', foreignKey: 'habilidadOfrecidaId' });
Oferta.belongsTo(Habilidad, { as: 'habilidadDeseada', foreignKey: 'habilidadDeseadaId' });

Usuario.hasMany(Sesion, { as: 'solicitudes', foreignKey: 'solicitanteId' });
Usuario.hasMany(Sesion, { as: 'proveedores', foreignKey: 'proveedorId' });
Oferta.hasMany(Sesion, { foreignKey: 'ofertaId' });
Sesion.belongsTo(Oferta, { foreignKey: 'ofertaId' });
Sesion.belongsTo(Usuario, { as: 'solicitante', foreignKey: 'solicitanteId' });
Sesion.belongsTo(Usuario, { as: 'proveedor', foreignKey: 'proveedorId' });

Usuario.hasMany(LogAcceso, { foreignKey: 'usuarioId' });
LogAcceso.belongsTo(Usuario, { foreignKey: 'usuarioId' });

export {
  sequelize,
  Usuario,
  Habilidad,
  Oferta,
  Sesion,
  LogAcceso
};