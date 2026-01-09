const db = require('../config/db');

const HistorialPedido = {

  crear: async (pedido_id, estado) => {
    const sql = `
      INSERT INTO historial_pedidos (pedido_id, estado)
      VALUES (?, ?)
    `;
    await db.execute(sql, [pedido_id, estado]);
  },

  obtenerPorPedido: async (pedido_id) => {
    const sql = `
      SELECT * FROM historial_pedidos
      WHERE pedido_id = ?
      ORDER BY fecha_cambio ASC
    `;
    const [rows] = await db.execute(sql, [pedido_id]);
    return rows;
  }
};

module.exports = HistorialPedido;
