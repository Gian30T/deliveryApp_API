const express = require('express');
const router = express.Router();
const controller = require('../controllers/detallePedido.controller');

router.post('/', controller.agregarProducto);
router.get('/:pedido_id', controller.obtenerDetalle);
router.put('/:id', controller.actualizarCantidad);
router.delete('/:id', controller.eliminarProducto);

module.exports = router;
