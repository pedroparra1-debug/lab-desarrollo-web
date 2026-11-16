const { Usuario, Cliente, Servicio, Historial, Boleta } = require('../models/schemas');

// --- USUARIOS ---
async function contarUsuarios() {
    return await Usuario.countDocuments();
}
async function insertarUsuariosIniciales(lista) {
    return await Usuario.insertMany(lista);
}
async function buscarUsuario(rut, password, rol) {
    return await Usuario.findOne({ rut: rut, password: password, rol: rol });
}

// --- CLIENTES ---
async function contarClientes() {
    return await Cliente.countDocuments();
}
async function insertarClientesIniciales(lista) {
    return await Cliente.insertMany(lista);
}
async function obtenerClientes() {
    return await Cliente.find();
}
async function crearCliente(datos) {
    const nuevo = new Cliente(datos);
    return await nuevo.save();
}
async function actualizarCliente(id, datos) {
    return await Cliente.findByIdAndUpdate(id, datos, { new: true });
}
async function borrarCliente(id) {
    return await Cliente.findByIdAndDelete(id);
}

// --- SERVICIOS ---
async function contarServicios() {
    return await Servicio.countDocuments();
}
async function insertarServiciosIniciales(lista) {
    return await Servicio.insertMany(lista);
}
async function obtenerServicios() {
    return await Servicio.find();
}
async function crearServicio(datos) {
    const nuevo = new Servicio(datos);
    return await nuevo.save();
}
async function borrarServicio(id) {
    return await Servicio.findByIdAndDelete(id);
}

// --- HISTORIAL ---
async function contarHistorial() {
    return await Historial.countDocuments();
}
async function insertarHistorialInicial(lista) {
    return await Historial.insertMany(lista);
}
async function obtenerHistorial() {
    return await Historial.find();
}
async function crearHistorial(datos) {
    const nuevo = new Historial(datos);
    return await nuevo.save();
}
async function borrarHistorial(id) {
    return await Historial.findByIdAndDelete(id);
}

// --- BOLETAS ---
async function obtenerBoletas() {
    return await Boleta.find();
}
async function crearBoleta(datos) {
    const nueva = new Boleta(datos);
    return await nueva.save();
}

module.exports = {
    contarUsuarios, insertarUsuariosIniciales, buscarUsuario,
    contarClientes, insertarClientesIniciales, obtenerClientes, crearCliente, actualizarCliente, borrarCliente,
    contarServicios, insertarServiciosIniciales, obtenerServicios, crearServicio, borrarServicio,
    contarHistorial, insertarHistorialInicial, obtenerHistorial, crearHistorial, borrarHistorial,
    obtenerBoletas, crearBoleta
};