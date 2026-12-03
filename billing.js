function calculateDeliveryCost(city, weightKg) {
  let baseRate;
  if (city === "Ivano-Frankivsk") {
    baseRate = 50.0;
  } else if (city === "Kyiv") {
    baseRate = 80.0;
  } else {
    baseRate = 110.0;
  }
  return Number((baseRate + (weightKg * 15.0)).toFixed(2));
}

function process_standard_invoice(amount, city, weightKg, taxRate = 0.20) {
    const delivery = calculateDeliveryCost(city, weightKg);
    const total = (amount * (1 + taxRate)) + delivery;
    return { status: "PROCESSED", total: Number(total.toFixed(2)) };
}

function process_tax_exempt_invoice(amount, city, weightKg) {
    const delivery = calculateDeliveryCost(city, weightKg);
    const total = amount + delivery;
    return { status: "TAX_EXEMPT", total: Number(total.toFixed(2)) };
}

module.exports = {
    calculateDeliveryCost,
    process_standard_invoice,
    process_tax_exempt_invoice,
};
