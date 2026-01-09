const Producto = require('../models/producto.model');

exports.crear = async (req, res) => {
  try {
    const { categoria_id, nombre, descripcion, precio, imagen_url } = req.body;

    if (!categoria_id || !nombre || !precio) {
      return res.status(400).json({
        message: 'Campos obligatorios faltantes'
      });
    }

    await Producto.crear({
      categoria_id,
      nombre,
      descripcion,
      precio,
      imagen_url
    });

    res.status(201).json({
      message: 'Producto creado correctamente'
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.listar = async (req, res) => {
  try {
    const productos = await Producto.listarTodos();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Producto.buscarPorId(id);

    if (!producto) {
      return res.status(404).json({
        message: 'Producto no encontrado'
      });
    }

    res.json(producto);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { categoria_id, nombre, descripcion, precio, imagen_url } = req.body;

    const productoExiste = await Producto.buscarPorId(id);
    if (!productoExiste) {
      return res.status(404).json({
        message: 'Producto no encontrado'
      });
    }

    await Producto.actualizar(id, {
      categoria_id,
      nombre,
      descripcion,
      precio,
      imagen_url
    });

    res.json({
      message: 'Producto actualizado correctamente'
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const { id } = req.params;

    const productoExiste = await Producto.buscarPorId(id);
    if (!productoExiste) {
      return res.status(404).json({
        message: 'Producto no encontrado'
      });
    }

    await Producto.eliminar(id);

    res.json({
      message: 'Producto eliminado correctamente'
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
