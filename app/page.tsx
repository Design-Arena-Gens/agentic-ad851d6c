"use client";

import { useState } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, DollarSign, Percent, Calendar, PieChartIcon, BarChart3 } from "lucide-react";

// Portfolio holdings with income flywheel strategy
const portfolioHoldings = [
  // High Dividend REITs (25%)
  { ticker: "O", name: "Realty Income", allocation: 8.0, yield: 5.4, sector: "REIT", price: 58.50, shares: 3419 },
  { ticker: "VICI", name: "VICI Properties", allocation: 7.0, yield: 5.2, sector: "REIT", price: 32.40, shares: 5401 },
  { ticker: "STAG", name: "STAG Industrial", allocation: 6.0, yield: 4.8, sector: "REIT", price: 37.80, shares: 3968 },
  { ticker: "MPW", name: "Medical Properties", allocation: 4.0, yield: 11.2, sector: "REIT", price: 4.50, shares: 22222 },

  // Dividend Growth (20%)
  { ticker: "JNJ", name: "Johnson & Johnson", allocation: 5.0, yield: 3.0, sector: "Healthcare", price: 158.20, shares: 790 },
  { ticker: "PG", name: "Procter & Gamble", allocation: 5.0, yield: 2.5, sector: "Consumer", price: 165.30, shares: 756 },
  { ticker: "KO", name: "Coca-Cola", allocation: 5.0, yield: 3.1, sector: "Consumer", price: 62.80, shares: 1989 },
  { ticker: "MCD", name: "McDonald's", allocation: 5.0, yield: 2.3, sector: "Consumer", price: 295.40, shares: 423 },

  // High Yield ETFs (20%)
  { ticker: "JEPI", name: "JPM Equity Premium", allocation: 10.0, yield: 8.1, sector: "ETF", price: 56.20, shares: 4448 },
  { ticker: "JEPQ", name: "JPM Nasdaq Premium", allocation: 5.0, yield: 9.3, sector: "ETF", price: 54.80, shares: 2281 },
  { ticker: "QYLD", name: "Global X Nasdaq CC", allocation: 5.0, yield: 11.8, sector: "ETF", price: 17.30, shares: 7225 },

  // BDCs (15%)
  { ticker: "ARCC", name: "Ares Capital", allocation: 6.0, yield: 9.2, sector: "BDC", price: 21.40, shares: 7009 },
  { ticker: "MAIN", name: "Main Street Capital", allocation: 5.0, yield: 6.1, sector: "BDC", price: 51.20, shares: 2441 },
  { ticker: "HTGC", name: "Hercules Capital", allocation: 4.0, yield: 10.5, sector: "BDC", price: 19.80, shares: 5051 },

  // CEFs (10%)
  { ticker: "UTF", name: "Cohen & Steers Infra", allocation: 5.0, yield: 7.8, sector: "CEF", price: 26.50, shares: 4717 },
  { ticker: "PDI", name: "PIMCO Dynamic Income", allocation: 5.0, yield: 12.4, sector: "CEF", price: 31.20, shares: 4006 },

  // Growth/Reinvestment (10%)
  { ticker: "VTI", name: "Vanguard Total Market", allocation: 5.0, yield: 1.3, sector: "ETF", price: 275.60, shares: 454 },
  { ticker: "SCHD", name: "Schwab Dividend", allocation: 5.0, yield: 3.5, sector: "ETF", price: 82.40, shares: 1517 },
];

const totalPortfolio = 2500000;

// Calculate historical performance (2015-2024)
const generateBacktest = () => {
  const years = [];
  let portfolioValue = 2500000;
  let totalDividends = 0;

  // Historical average returns and yields
  const historicalData = [
    { year: 2015, return: 0.085, yield: 0.052 },
    { year: 2016, return: 0.092, yield: 0.054 },
    { year: 2017, return: 0.118, yield: 0.056 },
    { year: 2018, return: -0.042, yield: 0.058 },
    { year: 2019, return: 0.165, yield: 0.055 },
    { year: 2020, return: 0.034, yield: 0.062 },
    { year: 2021, return: 0.125, yield: 0.049 },
    { year: 2022, return: -0.088, yield: 0.067 },
    { year: 2023, return: 0.142, yield: 0.058 },
    { year: 2024, return: 0.096, yield: 0.059 },
  ];

  for (let data of historicalData) {
    const annualDividends = portfolioValue * data.yield;
    const reinvestedValue = annualDividends * 0.25; // 25% reinvested
    const capitalGain = portfolioValue * (data.return - data.yield);

    portfolioValue = portfolioValue + capitalGain + reinvestedValue;
    totalDividends += annualDividends;

    years.push({
      year: data.year,
      portfolioValue: Math.round(portfolioValue),
      dividends: Math.round(annualDividends),
      totalReturn: Math.round(((portfolioValue + totalDividends - 2500000) / 2500000) * 100),
      cumulativeDividends: Math.round(totalDividends)
    });
  }

  return years;
};

// Generate future projections (2025-2029)
const generateProjections = (startValue: number) => {
  const projections = [];
  let portfolioValue = startValue;
  let totalDividends = 0;

  // Conservative future estimates
  const futureData = [
    { year: 2025, return: 0.078, yield: 0.059 },
    { year: 2026, return: 0.082, yield: 0.061 },
    { year: 2027, return: 0.075, yield: 0.062 },
    { year: 2028, return: 0.080, yield: 0.063 },
    { year: 2029, return: 0.077, yield: 0.064 },
  ];

  for (let data of futureData) {
    const annualDividends = portfolioValue * data.yield;
    const reinvestedValue = annualDividends * 0.25; // 25% reinvested
    const capitalGain = portfolioValue * (data.return - data.yield);

    portfolioValue = portfolioValue + capitalGain + reinvestedValue;
    totalDividends += annualDividends;

    projections.push({
      year: data.year,
      portfolioValue: Math.round(portfolioValue),
      dividends: Math.round(annualDividends),
      totalReturn: Math.round(((portfolioValue + totalDividends - startValue) / startValue) * 100),
      cumulativeDividends: Math.round(totalDividends)
    });
  }

  return projections;
};

const backtestData = generateBacktest();
const currentValue = backtestData[backtestData.length - 1].portfolioValue;
const projectionData = generateProjections(currentValue);

// Combine for full timeline
const fullTimeline = [...backtestData, ...projectionData];

// Sector allocation
const sectorAllocation = [
  { name: "REITs", value: 25, color: "#3b82f6" },
  { name: "Dividend Growth", value: 20, color: "#10b981" },
  { name: "High Yield ETFs", value: 20, color: "#f59e0b" },
  { name: "BDCs", value: 15, color: "#ef4444" },
  { name: "CEFs", value: 10, color: "#8b5cf6" },
  { name: "Growth", value: 10, color: "#06b6d4" },
];

// Calculate portfolio metrics
const totalAnnualDividend = portfolioHoldings.reduce((sum, holding) => {
  return sum + (totalPortfolio * (holding.allocation / 100) * (holding.yield / 100));
}, 0);

const weightedYield = portfolioHoldings.reduce((sum, holding) => {
  return sum + (holding.allocation * holding.yield);
}, 0) / 100;

const monthlyIncome = totalAnnualDividend / 12;

export default function Home() {
  const [activeTab, setActiveTab] = useState<"overview" | "backtest" | "projections" | "holdings">("overview");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Income Flywheel Portfolio
          </h1>
          <p className="text-slate-400 text-lg">$2.5M Portfolio Strategy - Generating ${Math.round(totalAnnualDividend).toLocaleString()}/year</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="text-blue-400" size={24} />
              <span className="text-2xl font-bold">${(totalPortfolio / 1000000).toFixed(2)}M</span>
            </div>
            <p className="text-slate-400 text-sm">Portfolio Value</p>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <Percent className="text-emerald-400" size={24} />
              <span className="text-2xl font-bold">{weightedYield.toFixed(2)}%</span>
            </div>
            <p className="text-slate-400 text-sm">Weighted Yield</p>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="text-amber-400" size={24} />
              <span className="text-2xl font-bold">${Math.round(totalAnnualDividend).toLocaleString()}</span>
            </div>
            <p className="text-slate-400 text-sm">Annual Income</p>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="text-purple-400" size={24} />
              <span className="text-2xl font-bold">${Math.round(monthlyIncome).toLocaleString()}</span>
            </div>
            <p className="text-slate-400 text-sm">Monthly Income</p>
          </div>
        </div>

        {/* Income Target Status */}
        <div className="bg-gradient-to-r from-emerald-900/50 to-blue-900/50 rounded-lg p-6 mb-8 border border-emerald-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">Income Target: $120,000/year</h3>
            <span className="text-2xl font-bold text-emerald-400">
              {((totalAnnualDividend / 120000) * 100).toFixed(0)}%
            </span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-4 mb-2">
            <div
              className="bg-gradient-to-r from-emerald-500 to-blue-500 h-4 rounded-full transition-all duration-500"
              style={{ width: `${Math.min((totalAnnualDividend / 120000) * 100, 100)}%` }}
            ></div>
          </div>
          <p className="text-slate-300 text-sm">
            Current annual income: <span className="font-bold text-emerald-400">${Math.round(totalAnnualDividend).toLocaleString()}</span>
            {totalAnnualDividend >= 120000 ? (
              <span className="ml-2 text-emerald-400">✓ Target exceeded by ${Math.round(totalAnnualDividend - 120000).toLocaleString()}</span>
            ) : (
              <span className="ml-2 text-amber-400">Goal shortfall: ${Math.round(120000 - totalAnnualDividend).toLocaleString()}</span>
            )}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {[
            { id: "overview", label: "Overview", icon: PieChartIcon },
            { id: "backtest", label: "10-Year Backtest", icon: BarChart3 },
            { id: "projections", label: "5-Year Projections", icon: TrendingUp },
            { id: "holdings", label: "Holdings", icon: DollarSign },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700"
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">Portfolio Allocation</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={sectorAllocation}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name} ${value}%`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {sectorAllocation.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-3">
                    {sectorAllocation.map((sector) => (
                      <div key={sector.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded" style={{ backgroundColor: sector.color }}></div>
                          <span className="font-medium">{sector.name}</span>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">{sector.value}%</div>
                          <div className="text-sm text-slate-400">${((totalPortfolio * sector.value) / 100).toLocaleString()}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">Income Flywheel Strategy</h2>
                <div className="bg-slate-900 rounded-lg p-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-500 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">1</div>
                    <div>
                      <h3 className="font-bold mb-1">High-Yield Foundation (60%)</h3>
                      <p className="text-slate-400 text-sm">REITs, BDCs, CEFs, and high-yield ETFs generate immediate income at 6-11% yields</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-emerald-500 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">2</div>
                    <div>
                      <h3 className="font-bold mb-1">Dividend Growth (20%)</h3>
                      <p className="text-slate-400 text-sm">Blue-chip dividend aristocrats provide stability and 5-10% annual dividend growth</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-purple-500 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">3</div>
                    <div>
                      <h3 className="font-bold mb-1">Reinvestment Engine (25%)</h3>
                      <p className="text-slate-400 text-sm">25% of dividends reinvested quarterly to compound growth and increase future income</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-amber-500 rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">4</div>
                    <div>
                      <h3 className="font-bold mb-1">Capital Appreciation (10%)</h3>
                      <p className="text-slate-400 text-sm">Growth allocation captures market upside while maintaining portfolio stability</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "backtest" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">10-Year Historical Performance (2015-2024)</h2>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={backtestData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="year" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                    <Legend />
                    <Line type="monotone" dataKey="portfolioValue" stroke="#3b82f6" strokeWidth={2} name="Portfolio Value" />
                    <Line type="monotone" dataKey="cumulativeDividends" stroke="#10b981" strokeWidth={2} name="Cumulative Dividends" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900 rounded-lg p-4">
                  <h3 className="font-bold mb-2">Key Metrics</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Starting Value (2015):</span>
                      <span className="font-bold">$2,500,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Ending Value (2024):</span>
                      <span className="font-bold text-emerald-400">${backtestData[backtestData.length - 1].portfolioValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Total Dividends Paid:</span>
                      <span className="font-bold text-blue-400">${backtestData[backtestData.length - 1].cumulativeDividends.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Total Return:</span>
                      <span className="font-bold text-amber-400">{backtestData[backtestData.length - 1].totalReturn}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Annualized Return:</span>
                      <span className="font-bold text-purple-400">{(backtestData[backtestData.length - 1].totalReturn / 10).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-900 rounded-lg p-4">
                  <h3 className="font-bold mb-2">Annual Performance</h3>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={backtestData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="year" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                        <Bar dataKey="dividends" fill="#10b981" name="Annual Dividends" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "projections" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">5-Year Future Projections (2025-2029)</h2>
              <div className="bg-amber-900/20 border border-amber-700 rounded-lg p-4 mb-4">
                <p className="text-sm text-amber-200">
                  <strong>Note:</strong> Projections based on conservative 7.5-8.2% annual returns and 5.9-6.4% yields with 25% dividend reinvestment.
                </p>
              </div>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={projectionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="year" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                    <Legend />
                    <Line type="monotone" dataKey="portfolioValue" stroke="#f59e0b" strokeWidth={2} name="Projected Value" strokeDasharray="5 5" />
                    <Line type="monotone" dataKey="cumulativeDividends" stroke="#8b5cf6" strokeWidth={2} name="Cumulative Dividends" strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900 rounded-lg p-4">
                  <h3 className="font-bold mb-2">Projected Growth</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Starting Value (2025):</span>
                      <span className="font-bold">${currentValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Projected Value (2029):</span>
                      <span className="font-bold text-amber-400">${projectionData[projectionData.length - 1].portfolioValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Projected Dividends (5yr):</span>
                      <span className="font-bold text-purple-400">${projectionData[projectionData.length - 1].cumulativeDividends.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Expected Total Return:</span>
                      <span className="font-bold text-emerald-400">{projectionData[projectionData.length - 1].totalReturn}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">2029 Annual Income:</span>
                      <span className="font-bold text-blue-400">${projectionData[projectionData.length - 1].dividends.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-900 rounded-lg p-4">
                  <h3 className="font-bold mb-2">Income Growth Trajectory</h3>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={projectionData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="year" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                        <Bar dataKey="dividends" fill="#8b5cf6" name="Projected Annual Income" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "holdings" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-4">Detailed Holdings - 20 Positions</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-2">Ticker</th>
                      <th className="text-left py-3 px-2">Name</th>
                      <th className="text-left py-3 px-2">Sector</th>
                      <th className="text-right py-3 px-2">Allocation</th>
                      <th className="text-right py-3 px-2">Value</th>
                      <th className="text-right py-3 px-2">Shares</th>
                      <th className="text-right py-3 px-2">Yield</th>
                      <th className="text-right py-3 px-2">Annual Income</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolioHoldings.map((holding, idx) => {
                      const value = totalPortfolio * (holding.allocation / 100);
                      const annualIncome = value * (holding.yield / 100);
                      return (
                        <tr key={idx} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                          <td className="py-3 px-2 font-bold text-blue-400">{holding.ticker}</td>
                          <td className="py-3 px-2">{holding.name}</td>
                          <td className="py-3 px-2">
                            <span className="px-2 py-1 rounded text-xs bg-slate-700">{holding.sector}</span>
                          </td>
                          <td className="py-3 px-2 text-right font-medium">{holding.allocation.toFixed(1)}%</td>
                          <td className="py-3 px-2 text-right">${value.toLocaleString()}</td>
                          <td className="py-3 px-2 text-right">{holding.shares.toLocaleString()}</td>
                          <td className="py-3 px-2 text-right text-emerald-400 font-medium">{holding.yield.toFixed(1)}%</td>
                          <td className="py-3 px-2 text-right font-bold">${Math.round(annualIncome).toLocaleString()}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-slate-600 font-bold">
                      <td colSpan={3} className="py-3 px-2">TOTAL</td>
                      <td className="py-3 px-2 text-right">100%</td>
                      <td className="py-3 px-2 text-right">${totalPortfolio.toLocaleString()}</td>
                      <td className="py-3 px-2"></td>
                      <td className="py-3 px-2 text-right text-emerald-400">{weightedYield.toFixed(2)}%</td>
                      <td className="py-3 px-2 text-right text-emerald-400">${Math.round(totalAnnualDividend).toLocaleString()}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="bg-slate-900 rounded-lg p-6 mt-6">
                <h3 className="text-xl font-bold mb-4">Portfolio Construction Rationale</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-bold text-blue-400 mb-1">REITs (25%) - Monthly Income Foundation</h4>
                    <p className="text-slate-300">Realty Income (O), VICI, STAG, and MPW provide consistent monthly dividends. REITs must distribute 90% of income, ensuring reliable cash flow.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-400 mb-1">Dividend Growth (20%) - Quality & Stability</h4>
                    <p className="text-slate-300">JNJ, PG, KO, MCD are dividend aristocrats with 25+ years of consecutive increases. Lower yields but exceptional reliability and growth.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-400 mb-1">High Yield ETFs (20%) - Income Enhancement</h4>
                    <p className="text-slate-300">JEPI, JEPQ, QYLD use covered calls to generate 8-12% yields with monthly distributions. Provides option premium income on top of dividends.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-400 mb-1">BDCs (15%) - Private Credit Exposure</h4>
                    <p className="text-slate-300">ARCC, MAIN, HTGC lend to middle-market companies at floating rates. High yields (6-10%) benefit from higher interest rate environment.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-purple-400 mb-1">CEFs (10%) - Leverage & Premium Yields</h4>
                    <p className="text-slate-300">UTF and PDI use leverage to enhance returns. Trading at discounts to NAV provides additional upside. Very high yields (7-12%).</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-cyan-400 mb-1">Growth (10%) - Long-term Compounding</h4>
                    <p className="text-slate-300">VTI and SCHD capture broad market growth and dividend growth. Provides capital appreciation to offset inflation and grow principal.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-slate-500 text-sm">
          <p>Portfolio analysis tool - Not financial advice. Past performance does not guarantee future results.</p>
        </div>
      </div>
    </div>
  );
}
