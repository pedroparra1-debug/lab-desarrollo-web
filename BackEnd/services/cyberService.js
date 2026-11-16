const repo = require('../repositories/cyberRepository');

// Poblado de datos iniciales si la base de datos está vacía
async function poblarDatosIniciales() {
    const totalUsuarios = await repo.contarUsuarios();
    if (totalUsuarios === 0) {
        await repo.insertarUsuariosIniciales([
            { rut: "11.111.111-1", password: "123", rol: "Admin" },
            { rut: "22.222.222-2", password: "123", rol: "Encargado" }
        ]);
        console.log("Usuarios de prueba creados (Admin: 11.111.111-1 | Encargado: 22.222.222-2 | Contraseña: 123)");
    }

    const totalClientes = await repo.contarClientes();
    if (totalClientes === 0) {
        await repo.insertarClientesIniciales([
            { nombre: "Pedro Parra", rut: "28.091.498-3" },
            { nombre: "Carlos Garcia", rut: "27.209.517-5" }
        ]);
        console.log("Clientes iniciales cargados");
    }

    const totalServicios = await repo.contarServicios();
    if (totalServicios === 0) {
        await repo.insertarServiciosIniciales([
            { nombre: "Impresión B/N (Hoja)", precio: "$100" },
            { nombre: "Bebida Lata 350ml", precio: "$1.200" },
            { nombre: "Snack / Galletas", precio: "$800" }
        ]);
        console.log("Servicios iniciales cargados");
    }

    const totalHistorial = await repo.contarHistorial();
    if (totalHistorial === 0) {
        await repo.insertarHistorialInicial([
            { fecha: "2026-10-15", cliente: "Pedro Parra", pc: "PC 1", tiempo: "2 horas", monto: "$12.000" },
            { fecha: "2026-10-15", cliente: "Carlos Garcia", pc: "PC 2", tiempo: "2 horas", monto: "$12.000" }
        ]);
        console.log("Historial inicial cargado");
    }
}

async function verificarLogin(rut, password, rol) {
    return await repo.buscarUsuario(rut, password, rol);
}

// Clientes
async function listarClientes() { return await repo.obtenerClientes(); }
async function guardarCliente(datos) { return await repo.crearCliente(datos); }
async function modificarCliente(id, datos) { return await repo.actualizarCliente(id, datos); }
async function eliminarCliente(id) { return await repo.borrarCliente(id); }

// Servicios
async function listarServicios() { return await repo.obtenerServicios(); }
async function guardarServicio(datos) { return await repo.crearServicio(datos); }
async function eliminarServicio(id) { return await repo.borrarServicio(id); }

// Historial
async function listarHistorial() { return await repo.obtenerHistorial(); }
async function guardarHistorial(datos) { return await repo.crearHistorial(datos); }
async function eliminarHistorial(id) { return await repo.borrarHistorial(id); }

// Boletas
async function listarBoletas() { return await repo.obtenerBoletas(); }
async function guardarBoleta(datos) { return await repo.crearBoleta(datos); }

module.exports = {
    poblarDatosIniciales,
    verificarLogin,
    listarClientes, guardarCliente, modificarCliente, eliminarCliente,
    listarServicios, guardarServicio, eliminarServicio,
    listarHistorial, guardarHistorial, eliminarHistorial,
    listarBoletas, guardarBoleta
};