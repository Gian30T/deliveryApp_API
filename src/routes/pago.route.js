const express = require('express');
const router = express.Router();
const pagoController = require('../controllers/pago.controller');

router.post('/', pagoController.crearPago);
router.get('/pedido/:pedido_id', pagoController.obtenerPagosPorPedido);
router.put('/:id', pagoController.actualizarEstadoPago);
router.delete('/:id', pagoController.eliminarPago);

module.exports = router;
