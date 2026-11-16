const service = require('../services/cyberService');

// Login
async function login(req, res) {
    try {
        const { rut, password, rol } = req.body;
        const usuario = await service.verificarLogin(rut, password, rol);
        if (usuario) {
            res.json({ ok: true, rol: usuario.rol, rut: usuario.rut });
        } else {
            res.status(401).json({ ok: false, mensaje: "RUT, contraseña o rol incorrectos" });
        }
    } catch (error) {
        res.status(500).json({ error: "Error en el servidor" });
    }
}

// Clientes
async function getClientes(req, res) {
    const clientes = await service.listarClientes();
    res.json(clientes);
}
async function postCliente(req, res) {
    const nuevo = await service.guardarCliente(req.body);
    res.json(nuevo);
}
async function putCliente(req, res) {
    const editado = await service.modificarCliente(req.params.id, req.body);
    res.json(editado);
}
async function deleteCliente(req, res) {
    await service.eliminarCliente(req.params.id);
    res.json({ mensaje: "Cliente eliminado" });
}

// Servicios
async function getServicios(req, res) {
    const servicios = await service.listarServicios();
    res.json(servicios);
}
async function postServicio(req, res) {
    const nuevo = await service.guardarServicio(req.body);
    res.json(nuevo);
}
async function deleteServicio(req, res) {
    await service.eliminarServicio(req.params.id);
    res.json({ mensaje: "Servicio eliminado" });
}

// Historial
async function getHistorial(req, res) {
    const historial = await service.listarHistorial();
    res.json(historial);
}
async function postHistorial(req, res) {
    const nuevo = await service.guardarHistorial(req.body);
    res.json(nuevo);
}
async function deleteHistorial(req, res) {
    await service.eliminarHistorial(req.params.id);
    res.json({ mensaje: "Registro eliminado" });
}

// Boletas
async function getBoletas(req, res) {
    const boletas = await service.listarBoletas();
    res.json(boletas);
}
async function postBoleta(req, res) {
    const nueva = await service.guardarBoleta(req.body);
    res.json(nueva);
}

module.exports = {
    login,
    getClientes, postCliente, putCliente, deleteCliente,
    getServicios, postServicio, deleteServicio,
    getHistorial, postHistorial, deleteHistorial,
    getBoletas, postBoleta
};