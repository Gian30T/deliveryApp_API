const db = require('../config/db');

const Direccion = {

  crear: async (direccion) => {
    const sql = `
      INSERT INTO direcciones
      (usuario_id, direccion, referencia, ciudad, distrito)
      VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await db.execute(sql, [
      direccion.usuario_id,
      direccion.direccion,
      direccion.referencia,
      direccion.ciudad,
      direccion.distrito
    ]);

    return result;
  },

  listarPorUsuario: async (usuarioId) => {
    const sql = `
      SELECT * FROM direcciones
      WHERE usuario_id = ? AND activo = true
    `;

    const [rows] = await db.execute(sql, [usuarioId]);
    return rows;
  },

  actualizar: async (id, direccion) => {
    const sql = `
      UPDATE direcciones
      SET direccion = ?, referencia = ?, ciudad = ?, distrito = ?
      WHERE id = ?
    `;

    const [result] = await db.execute(sql, [
      direccion.direccion,
      direccion.referencia,
      direccion.ciudad,
      direccion.distrito,
      id
    ]);

    return result;
  },

  desactivar: async (id) => {
    const sql = `
      UPDATE direcciones
      SET activo = false
      WHERE id = ?
    `;

    const [result] = await db.execute(sql, [id]);
    return result;
  }

};

module.exports = Direccion;
