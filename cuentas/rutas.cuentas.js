const express = require('express');
const router = express.Router();
const {
  getAllCuentas,
  getCuentaById,
  getCuentasByQuery,
  getCuentasBalance
} = require('../controllers/cuentas.controller');

// Endpoint para listar todas las cuentas
router.get('/cuentas', getAllCuentas);

// Endpoint para obtener cuenta por ID
router.get('/cuenta/:id', getCuentaById);

// Endpoint para obtener cuentas por queryParam (id, nombre o género)
router.get('/cuentas/search', getCuentasByQuery);

// Endpoint para obtener el balance total de cuentas activas
router.get('/cuentasBalance', getCuentasBalance);

module.exports = router;