const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedido.controller');

router.post('/', pedidoController.crear);
router.get('/', pedidoController.listarTodos);
router.get('/:id', pedidoController.obtener);
router.get('/usuario/:id', pedidoController.listarPorUsuario);
router.put('/:id/estado', pedidoController.cambiarEstado);
router.delete('/:id', pedidoController.cancelar);



module.exports = router;
