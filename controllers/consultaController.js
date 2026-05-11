const Consulta = require('../models/Consulta');

// GET  — Obtener todas las consultas
const getConsultas = async (req, res, next) => {
    try {
        const consultas = await Consulta.find().sort({ createdAt: -1 });
        res.json({ success: true, total: consultas.length, data: consultas });
    } catch (error) {
        next(error);
    }
};

// GET  — Obtener una consulta por ID
const getConsulta = async (req, res, next) => {
    try {
        const consulta = await Consulta.findById(req.params.id);
        if (!consulta) {
            return res.status(404).json({ success: false, mensaje: 'Consulta no encontrada' });
        }
        res.json({ success: true, data: consulta });
    } catch (error) {
        next(error);
    }
};

// POST  — Crear una nueva consulta 
const crearConsulta = async (req, res, next) => {
    try {
        const consulta = await Consulta.create(req.body);
        res.status(201).json({ success: true, mensaje: '¡Consulta enviada con éxito!', data: consulta });
    } catch (error) {
        next(error);
    }
};

// PUT  — Marcar una consulta como leída
const marcarLeida = async (req, res, next) => {
    try {
        const consulta = await Consulta.findByIdAndUpdate(
            req.params.id,
            { leida: true },
            { new: true }
        );
        if (!consulta) {
            return res.status(404).json({ success: false, mensaje: 'Consulta no encontrada' });
        }
        res.json({ success: true, data: consulta });
    } catch (error) {
        next(error);
    }
};

// DELETE  — Eliminar una consulta
const eliminarConsulta = async (req, res, next) => {
    try {
        const consulta = await Consulta.findByIdAndDelete(req.params.id);
        if (!consulta) {
            return res.status(404).json({ success: false, mensaje: 'Consulta no encontrada' });
        }
        res.json({ success: true, mensaje: 'Consulta eliminada correctamente' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getConsultas, getConsulta, crearConsulta, marcarLeida, eliminarConsulta };