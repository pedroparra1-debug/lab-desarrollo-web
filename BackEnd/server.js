const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const rutasApi = require('./routes/api');
const service = require('./services/cyberService');

const app = express();

app.use(cors());
app.use(express.json());

// Servir los archivos de la carpeta FrontEnd automáticamente
app.use(express.static(path.join(__dirname, '../FrontEnd')));

// Usar las rutas de la API con el prefijo /api
app.use('/api', rutasApi);

//redirección de ruta hacía login
app.get('/', (req, res) => {
    res.redirect('/login.html');
});

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("Conectado a MongoDB exitosamente");
        await service.poblarDatosIniciales();
        app.listen(PORT, () => {
            console.log("Servidor funcionando en http://localhost:" + PORT + "/login.html");
        });
    })
    .catch((error) => {
        console.log("Error al conectar a MongoDB:", error.message);
    });