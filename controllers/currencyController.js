
const rates = {
    USD: 1,
    EUR: 0.85,
    RUB: 75.50,
    GBP: 0.73,
    JPY: 110.25,
    CNY: 6.45
};

const getRates = (req, res) => {
    res.json({
        base: 'USD',
        rates: rates,
        timestamp: new Date().toISOString()
    });
};

const convertCurrency = (req, res) => {
    try {
        const { from, to, amount } = req.query;
        
        if (!from || !to || !amount) {
            return res.status(400).json({
                error: 'Необходимы параметры: from, to, amount'
            });
        }

        const fromRate = rates[from.toUpperCase()];
        const toRate = rates[to.toUpperCase()];
        const amountNum = parseFloat(amount);

        if (!fromRate || !toRate) {
            return res.status(400).json({
                error: 'Неподдерживаемая валюта'
            });
        }

        if (isNaN(amountNum) || amountNum <= 0) {
            return res.status(400).json({
                error: 'Сумма должна быть положительным числом'
            });
        }

        const amountInUSD = amountNum / fromRate;
        const convertedAmount = amountInUSD * toRate;

        res.json({
            from: from.toUpperCase(),
            to: to.toUpperCase(),
            amount: amountNum,
            convertedAmount: parseFloat(convertedAmount.toFixed(2)),
            rate: parseFloat((toRate / fromRate).toFixed(4))
        });
    } catch (error) {
        res.status(500).json({ error: 'Ошибка при конвертации' });
    }
};

const getConvertedAmount = (req, res) => {
    try {
        const { from, to, amount } = req.params;
        
        const fromRate = rates[from.toUpperCase()];
        const toRate = rates[to.toUpperCase()];
        const amountNum = parseFloat(amount);

        if (!fromRate || !toRate) {
            return res.status(400).json({
                error: 'Неподдерживаемая валюта'
            });
        }

        if (isNaN(amountNum) || amountNum <= 0) {
            return res.status(400).json({
                error: 'Сумма должна быть положительным числом'
            });
        }

        const amountInUSD = amountNum / fromRate;
        const convertedAmount = amountInUSD * toRate;

        res.json({
            from: from.toUpperCase(),
            to: to.toUpperCase(),
            amount: amountNum,
            convertedAmount: parseFloat(convertedAmount.toFixed(2)),
            rate: parseFloat((toRate / fromRate).toFixed(4))
        });
    } catch (error) {
        res.status(500).json({ error: 'Ошибка при конвертации' });
    }
};

module.exports = {
    getRates,
    convertCurrency,
    getConvertedAmount
};