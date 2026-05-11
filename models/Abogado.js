const mongoose = require('mongoose');

const abogadoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre del abogado es obligatorio'],
        trim: true
    },
    especialidad: {
        type: String,
        required: [true, 'La especialidad es obligatoria'],
        enum: ['penal', 'corporativo', 'familiar']
    },
    descripcion: {
        type: String,
        required: [true, 'La descripción es obligatoria'],
        trim: true
    },
    calificacion: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
    },
    numResenas: {
        type: Number,
        default: 0
    },
    foto: {
        type: String,
        default: 'default.png'
    }
}, {
    timestamps: true 
});

module.exports = mongoose.model('Abogado', abogadoSchema);