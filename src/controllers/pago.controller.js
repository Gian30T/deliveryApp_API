const Pago = require('../models/pago.model');

exports.crearPago = async (req, res) => {
  try {
    const { pedido_id, metodo_pago, monto } = req.body;

    if (!pedido_id || !metodo_pago || !monto) {
      return res.status(400).json({ message: 'Datos incompletos' });
    }

    await Pago.crear({
      pedido_id,
      metodo_pago,
      monto,
      estado: 'pendiente'
    });

    res.status(201).json({
      message: 'Pago registrado correctamente'
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerPagosPorPedido = async (req, res) => {
  try {
    const pagos = await Pago.obtenerPorPedido(req.params.pedido_id);
    res.json(pagos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizarEstadoPago = async (req, res) => {
  try {
    const { estado } = req.body;
    await Pago.actualizarEstado(req.params.id, estado);

    res.json({ message: 'Estado del pago actualizado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminarPago = async (req, res) => {
  try {
    await Pago.eliminar(req.params.id);
    res.json({ message: 'Pago eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
