const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
    rut: String,
    password: String,
    rol: String
});

const ClienteSchema = new mongoose.Schema({
    nombre: String,
    rut: String
});

const ServicioSchema = new mongoose.Schema({
    nombre: String,
    precio: String
});

const HistorialSchema = new mongoose.Schema({
    fecha: String,
    cliente: String,
    pc: String,
    tiempo: String,
    monto: String
});

const BoletaSchema = new mongoose.Schema({
    numeroBoleta: String,
    fecha: String,
    rut: String,
    nombre: String,
    servicio: String,
    cantidad: Number,
    precioUnitario: Number,
    subtotal: Number,
    iva: Number,
    total: Number
});

const Usuario = mongoose.model('Usuario', UsuarioSchema);
const Cliente = mongoose.model('Cliente', ClienteSchema);
const Servicio = mongoose.model('Servicio', ServicioSchema);
const Historial = mongoose.model('Historial', HistorialSchema);
const Boleta = mongoose.model('Boleta', BoletaSchema);

module.exports = { Usuario, Cliente, Servicio, Historial, Boleta };