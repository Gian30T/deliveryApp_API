const db = require('../config/db');

const Pago = {

  crear: async (pago) => {
    const sql = `
      INSERT INTO pagos (pedido_id, metodo_pago, monto, estado)
      VALUES (?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [
      pago.pedido_id,
      pago.metodo_pago,
      pago.monto,
      pago.estado || 'pendiente'
    ]);
    return result;
  },

  obtenerPorPedido: async (pedido_id) => {
    const sql = `SELECT * FROM pagos WHERE pedido_id = ?`;
    const [rows] = await db.execute(sql, [pedido_id]);
    return rows;
  },

  actualizarEstado: async (id, estado) => {
    const sql = `UPDATE pagos SET estado = ? WHERE id = ?`;
    const [result] = await db.execute(sql, [estado, id]);
    return result;
  },

  eliminar: async (id) => {
    const sql = `DELETE FROM pagos WHERE id = ?`;
    const [result] = await db.execute(sql, [id]);
    return result;
  }
};

module.exports = Pago;
