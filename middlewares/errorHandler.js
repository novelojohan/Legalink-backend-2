const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    // Error de ID inválido de MongoDB
    if (err.name === 'CastError') {
        return res.status(400).json({ success: false, mensaje: 'ID no válido' });
    }

    // Error de validación de Mongoose
    if (err.name === 'ValidationError') {
        const mensajes = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({ success: false, mensaje: mensajes.join(', ') });
    }

    res.status(500).json({ success: false, mensaje: 'Error interno del servidor' });
};

module.exports = errorHandler;