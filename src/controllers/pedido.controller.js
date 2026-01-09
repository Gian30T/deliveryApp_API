const Pedido = require('../models/pedido.model');
const HistorialPedido = require('../models/historialPedido.model');


exports.crear = async (req, res) => {
  try {
    const { usuario_id, direccion_id, metodo_pago } = req.body;

    if (!usuario_id || !direccion_id || !metodo_pago) {
      return res.status(400).json({ message: 'Datos incompletos' });
    }

    const pedidoId = await Pedido.crear({
      usuario_id,
      direccion_id,
      total: 0.00,
      estado: 'pendiente',
      metodo_pago
    });

    //REGISTRAR HISTORIAL
    await HistorialPedido.crear(pedidoId, 'pendiente');

    res.status(201).json({
      message: 'Pedido creado',
      pedido_id: pedidoId
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.obtener = async (req, res) => {
  try {
    const pedido = await Pedido.obtenerPorId(req.params.id);
    res.json(pedido);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.listarPorUsuario = async (req, res) => {
  try {
    const pedidos = await Pedido.listarPorUsuario(req.params.id);
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.cambiarEstado = async (req, res) => {
  try {
    const { estado } = req.body;
    const pedidoId = req.params.id;

    await Pedido.actualizarEstado(pedidoId, estado);

    //REGISTRAR HISTORIAL
    await HistorialPedido.crear(pedidoId, estado);

    res.json({ message: 'Estado actualizado y registrado en historial' });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.cancelar = async (req, res) => {
  try {
    const pedidoId = req.params.id;

    await Pedido.cancelar(pedidoId);

    //REGISTRAR HISTORIAL
    await HistorialPedido.crear(pedidoId, 'cancelado');

    res.json({ message: 'Pedido cancelado y registrado en historial' });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.listarTodos = async (req, res) => {
  try {
    const pedidos = await Pedido.listarTodos();
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


