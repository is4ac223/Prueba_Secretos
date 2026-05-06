require('@dotenvx/dotenvx').config();

const express = require('express');
const app = express();

// Middlewares
app.use(express.json());

// Variables de entorno
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Base de datos simulada (en memoria)
let notas = [
    { id: 1, titulo: 'Mi primera nota', contenido: 'Hola mundo' },
    { id: 2, titulo: 'Tareas', contenido: 'Hacer la tarea de secretos' }
];

let proximoId = 3;

// Rutas

// GET - Obtener todas las notas
app.get('/notas', (req, res) => {
    console.log(`📖 GET /notas - ${new Date().toLocaleTimeString()}`);
    res.json(notas);
});

// GET - Obtener una nota por ID
app.get('/notas/:id', (req, res) => {
    const { id } = req.params;
    const nota = notas.find(n => n.id === parseInt(id));

    if (!nota) {
        return res.status(404).json({ mensaje: 'Nota no encontrada' });
    }

    console.log(`📖 GET /notas/${id} - ${new Date().toLocaleTimeString()}`);
    res.json(nota);
});

// POST - Crear una nueva nota
app.post('/notas', (req, res) => {
    const { titulo, contenido } = req.body;

    if (!titulo || !contenido) {
        return res.status(400).json({ error: 'Título y contenido son requeridos' });
    }

    const nuevaNota = {
        id: proximoId++,
        titulo,
        contenido
    };

    notas.push(nuevaNota);
    console.log(`✏️ POST /notas - Nueva nota creada: "${titulo}"`);

    res.status(201).json(nuevaNota);
});

// PUT - Actualizar una nota
app.put('/notas/:id', (req, res) => {
    const { id } = req.params;
    const { titulo, contenido } = req.body;

    const nota = notas.find(n => n.id === parseInt(id));

    if (!nota) {
        return res.status(404).json({ mensaje: 'Nota no encontrada' });
    }

    if (titulo) nota.titulo = titulo;
    if (contenido) nota.contenido = contenido;

    console.log(`✏️ PUT /notas/${id} - Nota actualizada`);
    res.json(nota);
});

// DELETE - Eliminar una nota
app.delete('/notas/:id', (req, res) => {
    const { id } = req.params;

    const index = notas.findIndex(n => n.id === parseInt(id));

    if (index === -1) {
        return res.status(404).json({ mensaje: 'Nota no encontrada' });
    }

    const notaEliminada = notas.splice(index, 1);
    console.log(`🗑️ DELETE /notas/${id} - Nota eliminada: "${notaEliminada[0].titulo}"`);

    res.json({ mensaje: 'Nota eliminada', nota: notaEliminada[0] });
});

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.json({
        mensaje: '¡Bienvenido a la API de Notas!',
        version: '1.0.0',
        endpoints: {
            'GET /notas': 'Obtener todas las notas',
            'GET /notas/:id': 'Obtener una nota por ID',
            'POST /notas': 'Crear una nueva nota',
            'PUT /notas/:id': 'Actualizar una nota',
            'DELETE /notas/:id': 'Eliminar una nota'
        }
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log('='.repeat(60));
    console.log('🚀 SERVIDOR INICIADO');
    console.log('='.repeat(60));
    console.log(`📍 Puerto: ${PORT}`);
    console.log(`🔧 Ambiente: ${NODE_ENV}`);
    console.log(`⏰ Hora: ${new Date().toLocaleString()}`);
    console.log('='.repeat(60));
    console.log('');
    console.log('Endpoints disponibles:');
    console.log(`  GET  http://localhost:${PORT}/              (Información)`);
    console.log(`  GET  http://localhost:${PORT}/notas          (Todas las notas)`);
    console.log(`  GET  http://localhost:${PORT}/notas/1        (Nota por ID)`);
    console.log(`  POST http://localhost:${PORT}/notas          (Crear nota)`);
    console.log(`  PUT  http://localhost:${PORT}/notas/1        (Actualizar nota)`);
    console.log(`  DELETE http://localhost:${PORT}/notas/1      (Eliminar nota)`);
    console.log('');
    console.log('='.repeat(60));
});
