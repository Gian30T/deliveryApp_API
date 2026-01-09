const db = require('../config/db');

const Usuario = {
  crear: async (usuario) => {
    const sql = `
      INSERT INTO usuarios 
      (nombre, apellido, correo, contraseña, telefono, rol)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [
      usuario.nombre,
      usuario.apellido,
      usuario.correo,
      usuario.contraseña,
      usuario.telefono,
      usuario.rol
    ]);
    return result;
  },

  buscarPorCorreo: async (correo) => {
    const sql = `SELECT * FROM usuarios WHERE correo = ?`;
    const [rows] = await db.execute(sql, [correo]);
    return rows[0];
  }
};

module.exports = Usuario;
