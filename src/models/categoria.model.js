const db = require('../config/db');

const Categoria = {

  crear: async (categoria) => {
    const sql = `
      INSERT INTO categorias (nombre, descripcion)
      VALUES (?, ?)
    `;
    const [result] = await db.execute(sql, [
      categoria.nombre,
      categoria.descripcion
    ]);
    return result;
  },

  obtenerTodas: async () => {
    const sql = `SELECT * FROM categorias`;
    const [rows] = await db.execute(sql);
    return rows;
  },

  obtenerPorId: async (id) => {
    const sql = `SELECT * FROM categorias WHERE id = ?`;
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  },

  actualizar: async (id, categoria) => {
    const sql = `
      UPDATE categorias
      SET nombre = ?, descripcion = ?
      WHERE id = ?
    `;
    const [result] = await db.execute(sql, [
      categoria.nombre,
      categoria.descripcion,
      id
    ]);
    return result;
  },

  eliminar: async (id) => {
    const sql = `DELETE FROM categorias WHERE id = ?`;
    const [result] = await db.execute(sql, [id]);
    return result;
  }

};

module.exports = Categoria;
