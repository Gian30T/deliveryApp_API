const bcrypt = require('bcrypt');
const Usuario = require('../models/usuario.model');

exports.registrar = async (req, res) => {
  try {
    const { nombre, apellido, correo, contraseña, telefono } = req.body;

    if (!nombre || !apellido || !correo || !contraseña) {
      return res.status(400).json({
        message: 'Campos obligatorios faltantes'
      });
    }

    const existe = await Usuario.buscarPorCorreo(correo);
    if (existe) {
      return res.status(400).json({
        message: 'El correo ya está registrado'
      });
    }

    const contraseñaHash = await bcrypt.hash(contraseña, 10);

    await Usuario.crear({
      nombre,
      apellido,
      correo,
      contraseña: contraseñaHash,
      telefono,
      rol: 'cliente'
    });

    res.status(201).json({
      message: 'Usuario registrado correctamente'
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};


exports.login = async (req, res) => {
  try {

    console.log('================ LOGIN =================');
    console.log('BODY RECIBIDO DESDE ANDROID:', req.body);
    console.log('========================================');

    const { correo, contraseña } = req.body;

    // Validar campos
    if (!correo || !contraseña) {
      return res.status(400).json({
        message: 'Correo y contraseña son obligatorios'
      });
    }

    // Buscar usuario
    const usuario = await Usuario.buscarPorCorreo(correo);
    if (!usuario) {
      return res.status(404).json({
        message: 'Usuario no encontrado'
      });
    }

    // Comparar contraseña
    const passwordValida = await bcrypt.compare(
      contraseña,
      usuario.contraseña
    );

    if (!passwordValida) {
      return res.status(401).json({
        message: 'Contraseña incorrecta'
      });
    }

    // Login exitoso (no enviar contraseña)
    res.json({
      message: 'Login exitoso',
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        correo: usuario.correo,
        rol: usuario.rol
      }
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
