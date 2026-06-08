import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    port: 3306, 
    logging: false,
  }
);
export const conectarDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conectado a MySQL');
    await sequelize.sync({ alter: true });
    console.log('📦 Modelos sincronizados');
  } catch (error) {
    console.error('❌ Error de conexión:', error.message);
    process.exit(1);
  }
};

export default sequelize;