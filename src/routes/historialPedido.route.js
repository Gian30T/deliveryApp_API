const express = require('express');
const router = express.Router();
const historialController = require('../controllers/pedido.controller');

router.get('/pedido/:pedido_id', historialController.cambiarEstado);

module.exports = router;
