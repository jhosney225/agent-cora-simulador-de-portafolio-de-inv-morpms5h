
```javascript
const Anthropic = require("@anthropic-ai/sdk");
const fs = require("fs");
const path = require("path");

const client = new Anthropic();

// Simulación de datos de portafolio
class PortfolioSimulator {
  constructor() {
    this.portfolio = {
      stocks: [
        { symbol: "AAPL", shares: 10, purchasePrice: 150, currentPrice: 185 },
        { symbol: "GOOGL", shares: 5, purchasePrice: 2800, currentPrice: 3200 },
        { symbol: "MSFT", shares: 8, purchasePrice: 300, currentPrice: 380 },
        { symbol: "AMZN", shares: 3, purchasePrice: 3400, currentPrice: 3800 },
        { symbol: "TSLA", shares: 15, purchasePrice: 250, currentPrice: 240 },
      ],
      bonds: [
        { name: "US Treasury 10Y", amount: 10000, yieldRate: 0.045 },
        { name: "Corporate Bond A", amount: 5000, yieldRate: 0.055 },
      ],
      cash: 25000,
    };

    this.history = [];
    this.initializeHistory();
  }

  initializeHistory() {
    // Inicializar 30 días de histórico
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      this.history.push({
        date: date.toISOString().split("T")[0],
        totalValue: this.calculateTotalValue() + Math.random() * 5000 - 2500,
      });
    }
  }

  calculateTotalValue() {
    let totalStocks = this.portfolio.stocks.reduce((sum, stock) => {
      return sum + stock.shares * stock.currentPrice;
    }, 0);

    let totalBonds = this.portfolio.bonds.reduce((sum, bond) => {
      return sum + bond.amount;
    }, 0);

    return totalStocks + totalBonds + this.portfolio.cash;
  }

  calculateStockValue() {
    return this.portfolio.stocks.reduce((sum, stock) => {
      return sum + stock.shares * stock.currentPrice;
    }, 0);
  }

  calculateBondValue() {
    return this.portfolio.bonds.reduce((sum, bond) => {
      return sum + bond.amount;
    }, 0);
  }

  getPortfolioComposition() {
    const total = this.calculateTotalValue();
    return {
      stocks: ((this.calculateStockValue() / total) * 100).toFixed(2),
      bonds: ((this.calculateBondValue() / total) * 100).toFixed(2),
      cash: ((this.portfolio.cash / total) * 100).toFixed(2),
    };
  }

  simulateMarketChange() {
    // Simular cambios de precios
    this.portfolio.stocks.forEach((stock) => {
      const changePercent = (Math.random() - 0.5) * 0.04; // ±2%
      stock.currentPrice = stock.currentPrice * (1 + changePercent);
    });

    // Agregar al histórico
    const today = new Date().toISOString().split("T")[0];
    if (
      !this.history.some((h) => h.date === today) ||
      this.history[this.history.length - 1].date !== today
    ) {
      this.history.push({
        date: today,
        totalValue: this.calculateTotalValue(),
      });
    }
  }

  getAnalysisData() {
    const totalValue = this.calculateTotalValue();
    const initialValue = 50000; // Valor inicial asumido

    return {
      totalValue: totalValue.toFixed(2),
      totalGain: (totalValue - initialValue).toFixed(2),
      gainPercent: (((totalValue - initialValue) / initialValue) * 100).toFixed(
        2
      ),
      composition: this.getPortfolioComposition(),
      stocks: this.portfolio.stocks.map((s) => ({
        symbol: s.symbol,
        shares: s.shares,
        currentPrice: s.currentPrice.toFixed(2),
        totalValue: (s.shares * s.currentPrice).toFixed(2),
        gain: (
          (s.shares * (s.currentPrice - s.purchasePrice)) /
          s.purchasePrice
        ).toFixed(2),
      })),
      bonds: this.portfolio.bonds,
      cash: this.portfolio.cash.toFixed(2),
    };
  }

  createAsciiChart() {
    const data = this.history.slice(-30); // Últimos 30 días
    const minValue = Math.min(...data.map((d) => d.totalValue));
    const maxValue = Math.max(...data.map((d) => d.totalValue));
    const range = maxValue - minValue || 1;

    let chart = "\n📈 Histórico de 30 días:\n";
    chart += "┌" + "─".repeat(62) + "┐\n";

    data.forEach((point, idx) => {
      const normalized = (point.totalValue - minValue) / range;
      const barHeight = Math.round(normalized * 10);
      const bar = "█".repeat(Math.max(1, barHeight));
      chart += `│${point.date} ${bar.padEnd(10)} $${point.totalValue.toFixed(0).padStart(8)}│\n`;
    });

    chart += "└" + "─".repeat(62) + "┘\n";
    return chart;
  }
}

async function main() {
  console.log("🏦 Simulador de Portafolio de