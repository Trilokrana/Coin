"use client";

import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  ChevronRight,
  Star,
  Bell,
  Info,
  ArrowDown,
  ArrowUp,
  ExternalLink,
  LineChart,
  CandlestickChart,
  Download,
  Calendar,
  Search,
  ChevronDown,
  Candy,
} from "lucide-react";

import ChartTooltip from "../components/ChartTooltip";
import InfoTooltip from "../components/InfoTooltip";
import { infoStats } from "./data/InfoStats";
import data24h from "./data/24_hours.json";
import data7d from "./data/7_days.json";
import data30d from "./data/30_days.json";
import data90d from "./data/90_days.json";
import data365d from "./data/365_days.json";


const processData = (jsonData) => {
  const prices = jsonData.stats;
  const volumes = jsonData.total_volumes;
  return prices.map((pricePoint, index) => ({
    date: pricePoint[0],
    price: pricePoint[1],
    vol: volumes[index] ? volumes[index][1] : 0,
  }));
};

const chartData = {
  "24H": processData(data24h),
  "7D": processData(data7d),
  "1M": processData(data30d),
  "3M": processData(data90d),
  "1Y": processData(data365d),
};

const formatYAxisTick = (value) => {
  const inK = value / 1000;
  return `$${inK.toFixed(1).replace(/\.0$/, "")}K`;
};

const formatXAxisTick = (timestamp, period) => {
  const d = new Date(timestamp);
  switch (period) {
    case "24H": {
      return d.toLocaleDateString("en-US", { day: "numeric", month: "short" });
    }
    case "7D":
      return d.toLocaleDateString("en-US", { day: "numeric", month: "short" });
    case "1M":
      return d.toLocaleDateString("en-US", { day: "numeric", month: "short" });
    case "3M":
      return d.toLocaleDateString("en-US", { day: "numeric", month: "short" });
    case "1Y":
      return d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
    default:
      return "";
  }
};

export default function Home() {
  const [activeRange, setActiveRange] = useState("24H");
  const [isMarketCapOpen, setMarketCapOpen] = useState(false);

  const isRed = ["24H", "7D"].includes(activeRange);

  const handleRangeChange = (range) => {
    setActiveRange(range);
  };

  const currentData = chartData[activeRange];
  const chartColor = isRed ? "#ef4444" : "#22c55e";
  const chartGradient = isRed ? "url(#colorRed)" : "url(#colorGreen)";

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="container mx-auto max-w-screen-xl px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-6">
              <a href="#" aria-label="Home">
                <img
                  src="./coin_log.svg"
                  alt="CoinGecko Logo"
                  className="h-8 w-auto"
                />
              </a>
              <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold">
                {[
                  "Cryptocurrencies",
                  "Exchanges",
                  "NFT",
                  "Learn",
                  "Products",
                  "API",
                ].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-gray-700 hover:text-green-500 transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-4 text-sm font-semibold">
                <a
                  href="#"
                  className="flex items-center gap-1.5 hover:text-green-500 transition-colors"
                >
                  <Candy className="w-5 h-5" /> Candy
                </a>
                <a
                  href="#"
                  className="flex items-center gap-1.5 hover:text-green-500 transition-colors"
                >
                  <Star size={18} className="text-yellow-400" /> Portfolio
                </a>
              </div>
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Search"
                  className="bg-gray-100 rounded-lg pl-9 pr-10 py-2 w-40 md:w-56 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-mono border border-gray-300 rounded-md px-1.5 py-0.5">
                  /
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-screen-xl px-4 xl:px-0 mt-4">
        <div className="flex items-center text-sm text-gray-500 mb-6">
          <span className="text-gray-700 font-medium ">Cryptocurrencies</span>
          <ChevronRight className="h-4 w-4 mx-1" />
          <span className="text-gray-400 font-medium">Bitcoin Price</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 xl:grid-cols-12 gap-8">
          <aside className="lg:col-span-4 xl:col-span-4">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <img
                  src="https://assets.coingecko.com/coins/images/1/standard/bitcoin.png"
                  alt="Bitcoin"
                  className="h-6 w-6"
                />
                <h1 className="text-xl font-bold">Bitcoin</h1>
                <span className="text-gray-500 font-medium">BTC Price</span>
                <span className="bg-gray-200/50 text-gray-600 text-xs font-semibold px-2 py-1 rounded-lg">
                  #1
                </span>
              </div>
              <div className="flex items-end gap-3">
                <p className="text-4xl font-bold tracking-tight">$116,971</p>
                <div
                  className={`flex items-center gap-1 text-lg font-semibold ${
                    isRed ? "text-red-500" : "text-green-500"
                  }`}
                >
                  {isRed ? (
                    <ArrowDown className="h-4 w-4" />
                  ) : (
                    <ArrowUp className="h-4 w-4" />
                  )}
                  <span>
                    {activeRange === "24H" ? "0.1%" : "85.8%"} ({activeRange})
                  </span>
                </div>
              </div>
              <div className="text-gray-500 text-xs flex items-center space-x-1">
                <span>1.0000 BTC</span>
                <span className="flex items-center text-green-500">
                  <ArrowUp className="h-4 w-4 mr-0.5" /> 0.0%
                </span>
              </div>
              <div>
                <div className="h-1.5 w-full bg-gray-200 rounded-full relative">
                  <div className="absolute h-1.5 bg-gradient-to-r from-orange-400 to-green-500 rounded-full w-full"></div>
                </div>
                <div className="flex justify-between text-xs font-medium mt-1">
                  <span>$116,714</span>
                  <span>24h Range</span>
                  <span>$117,888</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex-grow flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold hover:bg-gray-100 transition-colors">
                  <Star className="h-4 w-4 text-gray-400" /> Add to Portfolio
                  <span className="text-gray-500 font-normal ml-1">
                    • 2,180,279 added
                  </span>
                </button>
                <button className="p-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 transition-colors">
                  <Bell className="h-5 w-5 text-gray-500" />
                </button>
              </div>
              <div className="space-y-3 text-sm">
                {infoStats.map((stat) => (
                  <div key={stat.label}>
                    <div
                      onClick={() =>
                        stat.isDropdown && setMarketCapOpen(!isMarketCapOpen)
                      }
                      className={`flex justify-between items-center border-b border-gray-200/60 py-2 ${
                        stat.isDropdown ? "cursor-pointer" : ""
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-gray-600">
                        {stat.label}
                        <InfoTooltip text={stat.tooltip}>
                          <Info className="h-3.5 w-3.5 text-gray-400" />
                        </InfoTooltip>
                      </div>
                      <p className="font-semibold text-gray-900 flex items-center gap-1">
                        {stat.value}
                        {stat.isDropdown && (
                          <ChevronDown
                            size={16}
                            className={`transition-transform ${
                              isMarketCapOpen ? "rotate-180" : ""
                            }`}
                          />
                        )}
                      </p>
                    </div>
                    {stat.isDropdown && isMarketCapOpen && (
                      <div className="mt-2 flex justify-between items-center pl-1">
                        <div className="flex items-center gap-1.5 text-gray-500">
                          Market Cap / FDV
                          <InfoTooltip text="Market Capitalization / Fully Diluted Valuation">
                            <Info className="h-3.5 w-3.5 text-gray-400" />
                          </InfoTooltip>
                        </div>
                        <p className="font-semibold text-gray-900">1.0</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button className="bg-green-500 text-white font-semibold py-2 rounded-lg text-sm hover:bg-green-600">
                  Buy / Sell
                </button>
                <button className="bg-green-500 text-white font-semibold py-2 rounded-lg text-sm hover:bg-green-600">
                  Wallet
                </button>
                <button className="bg-green-500 text-white font-semibold py-2 rounded-lg text-sm hover:bg-green-600">
                  Earn Crypto
                </button>
              </div>
              <div className="border-t border-gray-200 pt-6">
                <h2 className="font-bold text-lg mb-4">Info</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <p className="text-gray-500">Website</p>
                    <div className="flex gap-2">
                      <a
                        href="#"
                        className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg font-medium"
                      >
                        bitcoin.org
                      </a>
                      <a
                        href="#"
                        className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg font-medium"
                      >
                        Whitepaper
                      </a>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-gray-500">Explorers</p>
                    <button className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg font-medium w-28 text-left">
                      Mempool
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-gray-500">Wallets</p>
                    <button className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg font-medium w-28 text-left">
                      Ledger
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-gray-500">Community</p>
                    <div className="flex flex-wrap gap-2 justify-end">
                      <a
                        href="#"
                        className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg font-medium"
                      >
                        Reddit
                      </a>
                      <a
                        href="#"
                        className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg font-medium"
                      >
                        Twitter
                      </a>
                      <a
                        href="#"
                        className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg font-medium"
                      >
                        Facebook
                      </a>
                      <a
                        href="#"
                        className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg font-medium"
                      >
                        bitcointalk.org
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <section className="lg:col-span-8 xl:col-span-8">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-2 overflow-x-auto">
                {[
                  "Overview",
                  "Markets",
                  "News",
                  "Similar Coins",
                  "Historical Data",
                  "BTC Treasuries",
                  "BTC Halving",
                ].map((tab, index) => (
                  <a
                    key={tab}
                    href="#"
                    className={`whitespace-nowrap py-2 px-3 text-center border-b-2 font-semibold text-sm transition-colors ${
                      index === 0
                        ? "border-green-500 text-green-600"
                        : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                    }`}
                  >
                    {tab}
                    {index > 3 && (
                      <ExternalLink className="inline-block h-4 w-4 ml-1 mb-px " />
                    )}
                  </a>
                ))}
              </nav>
            </div>
            <div className="mt-4">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="flex items-center bg-gray-100 rounded-lg p-1 text-sm font-semibold">
                  <button className="px-3 py-1 rounded-md bg-white shadow-sm text-gray-800">
                    Price
                  </button>
                  <button className="px-3 py-1 rounded-md text-gray-500 hover:bg-white/60">
                    Market Cap
                  </button>
                  <button className="px-3 py-1 rounded-md text-gray-500 hover:bg-white/60">
                    TradingView
                  </button>
                </div>
                <div className="flex items-center bg-gray-100 rounded-lg p-1">
                  <button className="px-3 py-1 text-gray-500 bg-white rounded-md shadow-sm">
                    <LineChart size={18} />
                  </button>
                  <button className="px-3 py-1 text-gray-500 hover:bg-white rounded-md">
                    <CandlestickChart size={18} />
                  </button>
                </div>
                <div className="flex flex-wrap items-center bg-gray-100 rounded-lg p-1 text-sm font-semibold gap-2">
                  {["24H", "7D", "1M", "3M", "1Y"].map((range) => (
                    <button
                      key={range}
                      onClick={() => handleRangeChange(range)}
                      className={`px-2.5 py-1 rounded-md ${
                        activeRange === range
                          ? "bg-white shadow-sm text-gray-800"
                          : "text-gray-600 hover:bg-white/60"
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                  <button className="p-1 text-gray-600 hover:bg-white rounded-md">
                    Max
                  </button>
                  <button className="p-1 text-gray-600 hover:bg-white rounded-md">
                    LOG
                  </button>
                  <button className="p-1 text-gray-600 hover:bg-white rounded-md">
                    <Calendar size={18} />
                  </button>
                  <button className="p-1 text-gray-600 hover:bg-white rounded-md">
                    <Download size={18} />
                  </button>
                  <button className="p-1 text-gray-600 hover:bg-white rounded-md">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>
              <div style={{ width: "100%", height: 450 }} className="mt-12">
                <ResponsiveContainer>
                  <AreaChart
                    data={currentData}
                    margin={{ top: 5, right: 20, left: -10, bottom: 20 }}
                  >
                    <defs>
                      <linearGradient
                        id="colorGreen"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#22c55e"
                          stopOpacity={0.4}
                        />
                        <stop
                          offset="95%"
                          stopColor="#22c55e"
                          stopOpacity={0}
                        />
                      </linearGradient>
                      <linearGradient id="colorRed" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor="#ef4444"
                          stopOpacity={0.4}
                        />
                        <stop
                          offset="95%"
                          stopColor="#ef4444"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="date"
                      tickFormatter={(tick) =>
                        formatXAxisTick(tick, activeRange)
                      }
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                      dy={10}
                      interval="auto"
                      minTickGap={80}
                    />
                    <YAxis
                      orientation="right"
                      domain={["dataMin - 2000", "dataMax + 2000"]}
                      tickFormatter={formatYAxisTick}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                      tickCount={5}
                    />
                    <Tooltip
                      content={<ChartTooltip />}
                      cursor={{
                        stroke: "#9ca3af",
                        strokeWidth: 1,
                      }}
                    />
                    <CartesianGrid stroke="#e5e7eb" vertical={false} />
                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke={chartColor}
                      strokeWidth={2}
                      fillOpacity={1}
                      fill={chartGradient}
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
