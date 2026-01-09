const DetallePedido = require('../models/detallePedido.model');

exports.agregarProducto = async (req, res) => {
  try {
    const { pedido_id, producto_id, cantidad } = req.body;

    if (!pedido_id || !producto_id || !cantidad) {
      return res.status(400).json({ message: 'Datos incompletos' });
    }

    await DetallePedido.crear({ pedido_id, producto_id, cantidad });
    await DetallePedido.recalcularTotalPedido(pedido_id);

    res.status(201).json({ message: 'Producto agregado al pedido' });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerDetalle = async (req, res) => {
  try {
    const { pedido_id } = req.params;
    const detalle = await DetallePedido.obtenerPorPedido(pedido_id);

    res.json(detalle);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizarCantidad = async (req, res) => {
  try {
    const { id } = req.params;
    const { cantidad, pedido_id } = req.body;

    await DetallePedido.actualizarCantidad(id, cantidad);
    await DetallePedido.recalcularTotalPedido(pedido_id);

    res.json({ message: 'Cantidad actualizada' });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { pedido_id } = req.body;

    await DetallePedido.eliminar(id);
    await DetallePedido.recalcularTotalPedido(pedido_id);

    res.json({ message: 'Producto eliminado del pedido' });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
