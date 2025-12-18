const express = require('express');
const currencyRoutes = require('./routes/currencyRoutes');

const app = express();
const PORT = 3000;


app.use(express.json());

app.use(express.static('public'));

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});


app.use('/api/currency', currencyRoutes);


app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});