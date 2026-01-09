const db = require('../config/db');

const DetallePedido = {

  crear: async ({ pedido_id, producto_id, cantidad }) => {
    // obtener precio del producto
    const [producto] = await db.execute(
      'SELECT precio FROM productos WHERE id = ?',
      [producto_id]
    );

    const precio_unitario = producto[0].precio;

    const sql = `
      INSERT INTO detalle_pedido 
      (pedido_id, producto_id, cantidad, precio_unitario)
      VALUES (?, ?, ?, ?)
    `;

    await db.execute(sql, [
      pedido_id,
      producto_id,
      cantidad,
      precio_unitario
    ]);
  },

  obtenerPorPedido: async (pedido_id) => {
    const sql = `
      SELECT dp.*, p.nombre 
      FROM detalle_pedido dp
      JOIN productos p ON dp.producto_id = p.id
      WHERE dp.pedido_id = ?
    `;
    const [rows] = await db.execute(sql, [pedido_id]);
    return rows;
  },

  actualizarCantidad: async (id, cantidad) => {
    const sql = `
      UPDATE detalle_pedido
      SET cantidad = ?
      WHERE id = ?
    `;
    await db.execute(sql, [cantidad, id]);
  },

  eliminar: async (id) => {
    await db.execute(
      'DELETE FROM detalle_pedido WHERE id = ?',
      [id]
    );
  },

  recalcularTotalPedido: async (pedido_id) => {
    const sql = `
      UPDATE pedidos
      SET total = (
        SELECT IFNULL(SUM(subtotal), 0)
        FROM detalle_pedido
        WHERE pedido_id = ?
      )
      WHERE id = ?
    `;
    await db.execute(sql, [pedido_id, pedido_id]);
  }
};

module.exports = DetallePedido;
