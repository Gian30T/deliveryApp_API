const db = require('../config/db');

const Pedido = {

  crear: async (pedido) => {
    const sql = `
      INSERT INTO pedidos
      (usuario_id, direccion_id, total, estado, metodo_pago)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [
      pedido.usuario_id,
      pedido.direccion_id,
      pedido.total,
      pedido.estado,
      pedido.metodo_pago
    ]);
    return result.insertId;
  },

  obtenerPorId: async (id) => {
    const sql = `SELECT * FROM pedidos WHERE id = ?`;
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
  },

  listarPorUsuario: async (usuarioId) => {
    const sql = `
      SELECT * FROM pedidos
      WHERE usuario_id = ?
      ORDER BY fecha_pedido DESC
    `;
    const [rows] = await db.execute(sql, [usuarioId]);
    return rows;
  },

  actualizarEstado: async (id, estado) => {
    const sql = `
      UPDATE pedidos SET estado = ?
      WHERE id = ?
    `;
    const [result] = await db.execute(sql, [estado, id]);
    return result;
  },

  cancelar: async (id) => {
    const sql = `
      UPDATE pedidos SET estado = 'cancelado'
      WHERE id = ?
    `;
    const [result] = await db.execute(sql, [id]);
    return result;
  },

  listarTodos: async () => {
  const sql = `
    SELECT 
      p.id,
      u.nombre AS usuario,
      p.total,
      p.estado,
      p.metodo_pago,
      p.fecha_pedido
    FROM pedidos p
    JOIN usuarios u ON u.id = p.usuario_id
    ORDER BY p.fecha_pedido DESC
  `;

  const [rows] = await db.execute(sql);
  return rows;
}


};

module.exports = Pedido;
