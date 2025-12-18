const express = require('express');
const router = express.Router();
const {
    getRates,
    convertCurrency,
    getConvertedAmount
} = require('../controllers/currencyController');

router.get('/rates', getRates);

router.get('/convert', convertCurrency);

router.get('/convert/:from/:to/:amount', getConvertedAmount);

module.exports = router;