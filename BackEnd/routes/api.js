const express = require('express');
const router = express.Router();
const controller = require('../controllers/cyberController');

// Ruta de Login
router.post('/login', controller.login);

// Rutas de Clientes
router.get('/clientes', controller.getClientes);
router.post('/clientes', controller.postCliente);
router.put('/clientes/:id', controller.putCliente);
router.delete('/clientes/:id', controller.deleteCliente);

// Rutas de Servicios
router.get('/servicios', controller.getServicios);
router.post('/servicios', controller.postServicio);
router.delete('/servicios/:id', controller.deleteServicio);

// Rutas de Historial
router.get('/historial', controller.getHistorial);
router.post('/historial', controller.postHistorial);
router.delete('/historial/:id', controller.deleteHistorial);

// Rutas de Boletas
router.get('/boletas', controller.getBoletas);
router.post('/boletas', controller.postBoleta);

module.exports = router;