const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');

const abogadoRoutes = require('./routes/abogadoRoutes');
const consultaRoutes = require('./routes/consultaRoutes');


dotenv.config();


connectDB();

const app = express();


app.use(cors()); 
app.use(express.json()); 


app.use('/api/abogados', abogadoRoutes);
app.use('/api/consultas', consultaRoutes);


app.get('/', (req, res) => {
    res.json({ mensaje: 'API de Legalink funcionando correctamente ✅' });
});


app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});