const express = require('express');
const router = express.Router();
const {
    getAbogados,
    getAbogado,
    crearAbogado,
    actualizarAbogado,
    eliminarAbogado
} = require('../controllers/abogadoController');

router.route('/')
    .get(getAbogados)      
    .post(crearAbogado);   

router.route('/:id')
    .get(getAbogado)           
    .put(actualizarAbogado)    
    .delete(eliminarAbogado);  
module.exports = router;