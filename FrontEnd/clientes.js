document.addEventListener("DOMContentLoaded", () => {
    const rol = localStorage.getItem("userrole") || "Encargado";
    const textoRol = document.getElementById("rol-display");
    if (textoRol) {
        textoRol.textContent = rol;
    }

    const formCliente = document.getElementById("formulario-cliente");
    const inputNombre = document.getElementById("nombre-cliente");
    const inputRut = document.getElementById("rut-cliente");
    const inputBuscar = document.getElementById("filtrar-clientes");
    const tablaClientesBody = document.querySelector(".tabla-clientes tbody");
    const formatoRut = /^[0-9.]+-[0-9kK]$/;

    // Cargar clientes
    async function cargarClientes() {
        if (!tablaClientesBody) return;
        try {
            const respuesta = await fetch("/api/clientes");
            const clientes = await respuesta.json();
            tablaClientesBody.innerHTML = "";

            clientes.forEach((cliente) => {
                const fila = document.createElement("tr");
                fila.dataset.id = cliente._id;
                fila.innerHTML = `
                    <td>${cliente.nombre}</td>
                    <td>${cliente.rut}</td>
                    <td>
                        <button class="btn-accion editar-cliente">Editar</button>
                        <button class="btn-accion apagar eliminar-cliente">Eliminar</button>
                    </td>
                `;
                tablaClientesBody.appendChild(fila);
            });
        } catch (error) {
            alert("No se pudieron cargar los clientes.");
        }
    }

    // Agregar cliente
    if (formCliente) {
        formCliente.addEventListener("submit", async (event) => {
            event.preventDefault();
            const nombre = inputNombre.value.trim();
            const rut = inputRut.value.trim();

            if (nombre === "" || rut === "") {
                alert("Por favor, complete todos los campos.");
                return;
            }
            if (!formatoRut.test(rut)) {
                alert("RUT inválido. Usa el formato 12.345.678-9.");
                return;
            }

            try {
                const respuesta = await fetch("/api/clientes", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ nombre, rut })
                });

                if (!respuesta.ok) {
                    alert("Error al guardar el cliente.");
                    return;
                }

                formCliente.reset();
                await cargarClientes();
                alert("Cliente agregado exitosamente.");
            } catch (error) {
                alert("No se pudo conectar con el servidor.");
            }
        });
    }

    // Editar y eliminar
    if (tablaClientesBody) {
        tablaClientesBody.addEventListener("click", async (event) => {
            const fila = event.target.closest("tr");
            if (!fila) return;
            const id = fila.dataset.id;

            if (event.target.classList.contains("eliminar-cliente")) {
                if (!confirm("¿Está seguro de que desea eliminar este cliente?")) return;

                try {
                    const respuesta = await fetch(`/api/clientes/${id}`, {
                        method: "DELETE"
                    });

                    if (!respuesta.ok) {
                        alert("Error al eliminar el cliente.");
                        return;
                    }

                    await cargarClientes();
                    alert("Cliente eliminado exitosamente.");
                } catch (error) {
                    alert("No se pudo conectar con el servidor.");
                }
            } else if (event.target.classList.contains("editar-cliente")) {
                const celdas = fila.querySelectorAll("td");
                const nuevoNombre = prompt("Ingrese el nuevo nombre del cliente:", celdas[0].textContent);
                if (nuevoNombre === null) return;

                const nuevoRut = prompt("Ingrese el nuevo RUT del cliente:", celdas[1].textContent);
                if (nuevoRut === null) return;

                const nombreLimpio = nuevoNombre.trim();
                const rutLimpio = nuevoRut.trim();

                if (nombreLimpio === "" || rutLimpio === "") {
                    alert("El nombre y el RUT no pueden quedar vacíos.");
                    return;
                }
                if (!formatoRut.test(rutLimpio)) {
                    alert("RUT inválido. Usa el formato 12.345.678-9.");
                    return;
                }

                try {
                    const respuesta = await fetch(`/api/clientes/${id}`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ nombre: nombreLimpio, rut: rutLimpio })
                    });

                    if (!respuesta.ok) {
                        alert("Error al editar el cliente.");
                        return;
                    }

                    await cargarClientes();
                    alert("Cliente editado exitosamente.");
                } catch (error) {
                    alert("No se pudo conectar con el servidor.");
                }
            }
        });
    }

    if (inputBuscar && tablaClientesBody) {
        inputBuscar.addEventListener("input", () => {
            const textoBusqueda = inputBuscar.value.toLowerCase();
            const filas = tablaClientesBody.querySelectorAll("tr");
            filas.forEach((fila) => {
                const nombre = fila.cells[0].textContent.toLowerCase();
                const rut = fila.cells[1].textContent.toLowerCase();
                if (nombre.includes(textoBusqueda) || rut.includes(textoBusqueda)) {
                    fila.style.display = "";
                } else {
                    fila.style.display = "none";
                }
            });
        });
    }

    cargarClientes();
});