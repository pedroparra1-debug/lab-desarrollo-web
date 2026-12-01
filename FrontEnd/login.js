const form = document.getElementById('loginform');

form.addEventListener('submit', async function(event) {
    event.preventDefault();

    const rut = document.getElementById('user_name').value.trim();
    const password = document.getElementById('password').value.trim();
    const clickedButton = event.submitter;
    const rol = clickedButton.getAttribute('data-role') || 'Encargado';

    // Validación de formato de RUT (solo números, puntos opcionales, guion y dígito o K)
    const formatoRut = /^[0-9.]+-[0-9kK]$/;
    if (!formatoRut.test(rut)) {
        alert('RUT inválido. Usa el formato 11.111.111-1 (sin letras al inicio).');
        return;
    }

    try {
        const respuesta = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ rut: rut, password: password, rol: rol })
        });

        const datos = await respuesta.json();

        if (respuesta.ok && datos.ok) {
            localStorage.setItem('userrole', datos.rol);
            window.location.href = 'main.html';
        } else {
            alert(datos.mensaje || 'RUT, contraseña o rol incorrectos.');
        }
    } catch (error) {
        alert('No se pudo conectar con el servidor.');
    }
});