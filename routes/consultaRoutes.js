const express = require('express');
const router = express.Router();
const {
    getConsultas,
    getConsulta,
    crearConsulta,
    marcarLeida,
    eliminarConsulta
} = require('../controllers/consultaController');

router.route('/')
    .get(getConsultas)     
    .post(crearConsulta);  

router.route('/:id')
    .get(getConsulta)          
    .put(marcarLeida)          
    .delete(eliminarConsulta); 

module.exports = router;