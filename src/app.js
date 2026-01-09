const express = require('express');
require('./config/db');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API Delivery funcionando 🚀');
});

const cors = require("cors");


app.use(cors({
    origin: "http://127.0.0.1:8080"
}));

//Rutas
const usuarioRoutes = require('./routes/usuario.route');
app.use('/api/usuarios', usuarioRoutes);

const categoriaRoutes = require('./routes/categoria.route');
app.use('/api/categorias', categoriaRoutes);

const productoRoutes = require('./routes/producto.route');
app.use('/api/productos', productoRoutes);

const direccionRoutes = require('./routes/direccion.route');
app.use('/api/direcciones', direccionRoutes);

const pedidoRoutes = require('./routes/pedido.route');
app.use('/api/pedidos', pedidoRoutes);

const detallePedidoRoutes = require('./routes/detallePedido.route');
app.use('/api/detalle-pedido', detallePedidoRoutes);

const pagoRoutes = require('./routes/pago.route');
app.use('/api/pagos', pagoRoutes);

const historialRoutes = require('./routes/historialPedido.route');
app.use('/api/historial', historialRoutes);


module.exports = app;
