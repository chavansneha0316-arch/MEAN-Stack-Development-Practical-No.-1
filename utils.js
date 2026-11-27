
const getCurrentDate = () => new Date().toISOString();

const formatCurrency = (amount) => {
    return "$" + amount;
};

exports.getCurrentDate = getCurrentDate;
exports.formatCurrency = formatCurrency;
