const express = require('express');
const cuentasRoutes = require('./cuentas/rutas.cuentas');

const app = express();
const PORT = 3130;

app.use(express.json());
app.use('/api', cuentasRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});