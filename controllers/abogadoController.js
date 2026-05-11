const Abogado = require('../models/Abogado');

// GET  — Obtener todos los abogados
const getAbogados = async (req, res, next) => {
    try {
        // Se puede filtrar por especialidad
        const filtro = {};
        if (req.query.especialidad) {
            filtro.especialidad = req.query.especialidad;
        }
        const abogados = await Abogado.find(filtro).sort({ calificacion: -1 });
        res.json({ success: true, total: abogados.length, data: abogados });
    } catch (error) {
        next(error);
    }
};

// GET  — Obtener un abogado por ID
const getAbogado = async (req, res, next) => {
    try {
        const abogado = await Abogado.findById(req.params.id);
        if (!abogado) {
            return res.status(404).json({ success: false, mensaje: 'Abogado no encontrado' });
        }
        res.json({ success: true, data: abogado });
    } catch (error) {
        next(error);
    }
};

// POST  — Crear un abogado
const crearAbogado = async (req, res, next) => {
    try {
        const abogado = await Abogado.create(req.body);
        res.status(201).json({ success: true, data: abogado });
    } catch (error) {
        next(error);
    }
};

// PUT  — Actualizar un abogado
const actualizarAbogado = async (req, res, next) => {
    try {
        const abogado = await Abogado.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!abogado) {
            return res.status(404).json({ success: false, mensaje: 'Abogado no encontrado' });
        }
        res.json({ success: true, data: abogado });
    } catch (error) {
        next(error);
    }
};

// DELETE — Eliminar un abogado
const eliminarAbogado = async (req, res, next) => {
    try {
        const abogado = await Abogado.findByIdAndDelete(req.params.id);
        if (!abogado) {
            return res.status(404).json({ success: false, mensaje: 'Abogado no encontrado' });
        }
        res.json({ success: true, mensaje: 'Abogado eliminado correctamente' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getAbogados, getAbogado, crearAbogado, actualizarAbogado, eliminarAbogado };