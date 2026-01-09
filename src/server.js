const app = require('./app');

const PORT = process.env.PORT || 3000;

console.log('SERVER INICIANDO');

app.listen(PORT, () => {
  console.log(`SERVIDOR ESCUCHANDO EN PUERTO ${PORT}`);
});