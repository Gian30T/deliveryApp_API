const db = require('../config/db');

const Producto = {

  crear: async (producto) => {
    const sql = `
      INSERT INTO productos
      (categoria_id, nombre, descripcion, precio, imagen_url)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [
      producto.categoria_id,
      producto.nombre,
      producto.descripcion,
      producto.precio,
      producto.imagen_url
    ]);
    return result;
  },

  listarTodos: async () => {
    const sql = `
      SELECT p.*, c.nombre AS categoria
      FROM productos p
      INNER JOIN categorias c ON p.categoria_id = c.id
      WHERE p.disponible = true
    `;
    const [rows] = await db.execute(sql);
    return rows;
  },

  buscarPorId: async (id) => {
    const sql = `SELECT * FROM productos WHERE id = ?`;
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  },

  actualizar: async (id, producto) => {
    const sql = `
      UPDATE productos
      SET categoria_id = ?,
          nombre = ?,
          descripcion = ?,
          precio = ?,
          imagen_url = ?
      WHERE id = ?
    `;
    const [result] = await db.execute(sql, [
      producto.categoria_id,
      producto.nombre,
      producto.descripcion,
      producto.precio,
      producto.imagen_url,
      id
    ]);
    return result;
  },

  eliminar: async (id) => {
    const sql = `
      UPDATE productos
      SET disponible = false
      WHERE id = ?
    `;
    const [result] = await db.execute(sql, [id]);
    return result;
  }

};

module.exports = Producto;
