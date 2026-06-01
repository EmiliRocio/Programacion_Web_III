const express = require('express');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Configuración de la base de datos
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'tienda',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
}).promise();

// ==================== ENDPOINTS ====================

// 1. POST /categorias - Registrar nueva categoría
app.post('/categorias', async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    
    // Validación
    if (!nombre) {
      return res.status(400).json({ 
        error: 'El nombre es obligatorio' 
      });
    }
    
    // Insertar en la base de datos
    const [result] = await db.execute(
      'INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)',
      [nombre, descripcion || null]
    );
    
    res.status(201).json({ 
      message: 'Categoría creada exitosamente',
      id: result.insertId, 
      nombre, 
      descripcion 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// 2. GET /categorias - Obtener todas las categorías
app.get('/categorias', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM categorias ORDER BY id DESC');
    res.json({
      success: true,
      count: rows.length,
      categorias: rows
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// 3. GET /categorias/:id - Obtener categoría con sus productos
app.get('/categorias/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Buscar la categoría
    const [categoria] = await db.execute(
      'SELECT * FROM categorias WHERE id = ?', 
      [id]
    );
    
    if (categoria.length === 0) {
      return res.status(404).json({ 
        error: 'Categoría no encontrada' 
      });
    }
    
    // Buscar productos de esa categoría
    const [productos] = await db.execute(
      'SELECT * FROM productos WHERE categoriaId = ?', 
      [id]
    );
    
    res.json({
      ...categoria[0],
      total_productos: productos.length,
      productos: productos
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// 4. PATCH /categorias/:id - Actualizar categoría
app.patch('/categorias/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;
    
    // Construir la consulta dinámicamente
    let updates = [];
    let values = [];
    
    if (nombre) {
      updates.push('nombre = ?');
      values.push(nombre);
    }
    
    if (descripcion !== undefined) {
      updates.push('descripcion = ?');
      values.push(descripcion);
    }
    
    if (updates.length === 0) {
      return res.status(400).json({ 
        error: 'No hay datos para actualizar' 
      });
    }
    
    values.push(id);
    
    const [result] = await db.execute(
      `UPDATE categorias SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        error: 'Categoría no encontrada' 
      });
    }
    
    res.json({ 
      message: 'Categoría actualizada exitosamente',
      updated: true
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// 5. DELETE /categorias/:id - Eliminar categoría y sus productos
app.delete('/categorias/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Verificar si la categoría existe
    const [categoria] = await db.execute(
      'SELECT * FROM categorias WHERE id = ?', 
      [id]
    );
    
    if (categoria.length === 0) {
      return res.status(404).json({ 
        error: 'Categoría no encontrada' 
      });
    }
    
    // Eliminar la categoría (los productos se eliminan automáticamente por ON DELETE CASCADE)
    const [result] = await db.execute(
      'DELETE FROM categorias WHERE id = ?', 
      [id]
    );
    
    res.json({ 
      message: 'Categoría y todos sus productos eliminados exitosamente',
      categoria_eliminada: categoria[0].nombre
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// Ruta de prueba para verificar que el servidor funciona
app.get('/', (req, res) => {
  res.json({
    message: 'API de Categorías funcionando correctamente',
    endpoints: {
      POST: '/categorias - Crear categoría',
      GET: '/categorias - Listar categorías',
      GET: '/categorias/:id - Obtener categoría con productos',
      PATCH: '/categorias/:id - Actualizar categoría',
      DELETE: '/categorias/:id - Eliminar categoría y sus productos'
    }
  });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Ruta no encontrada' 
  });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
  console.log(` Endpoints disponibles:`);
  console.log(`   POST   /categorias`);
  console.log(`   GET    /categorias`);
  console.log(`   GET    /categorias/:id`);
  console.log(`   PATCH  /categorias/:id`);
  console.log(`   DELETE /categorias/:id`);
});