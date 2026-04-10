export const generateInsight = (coin) => {
  const change = coin.price_change_percentage_24h;
  const volumeRatio = coin.total_volume / coin.market_cap;

  if (change > 5 && volumeRatio > 0.1) {
    return "Strong bullish momentum with high volume 🚀";
  }

  if (change > 5 && volumeRatio < 0.05) {
    return "Rising price but weak volume ⚠️";
  }

  if (change < -5 && volumeRatio > 0.1) {
    return "Heavy selling pressure 🔻";
  }

  if (change < -5 && volumeRatio < 0.05) {
    return "Drop with low volume — possible reversal 🔄";
  }

  return "Stable movement — no strong signal";
};
