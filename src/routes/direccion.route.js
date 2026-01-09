const express = require('express');
const router = express.Router();

const direccionController = require('../controllers/direccion.controller');

router.post('/', direccionController.crear);
router.get('/usuario/:id', direccionController.listarPorUsuario);
router.put('/:id', direccionController.actualizar);
router.delete('/:id', direccionController.eliminar);

module.exports = router;
