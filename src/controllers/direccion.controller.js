const Direccion = require('../models/direccion.model');

exports.crear = async (req, res) => {
  try {

    console.log('📦 BODY DIRECCIÓN:', req.body);

    const {
      usuario_id,
      direccion,
      referencia,
      ciudad,
      distrito
    } = req.body;

    if (!usuario_id || !direccion || !ciudad) {
      return res.status(400).json({
        message: 'Campos obligatorios faltantes'
      });
    }

    await Direccion.crear({
      usuario_id,
      direccion,
      referencia,
      ciudad,
      distrito
    });

    res.status(201).json({
      message: 'Dirección registrada correctamente'
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.listarPorUsuario = async (req, res) => {
  try {
    const usuarioId = req.params.id;
    const direcciones = await Direccion.listarPorUsuario(usuarioId);
    res.json(direcciones);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const id = req.params.id;
    await Direccion.actualizar(id, req.body);

    res.json({
      message: 'Dirección actualizada correctamente'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const id = req.params.id;
    await Direccion.desactivar(id);

    res.json({
      message: 'Dirección desactivada correctamente'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
