"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBitcoin } from "react-icons/fa";
import { FaRegNewspaper } from "react-icons/fa6";

const Navbar = () => {
  const pathname = usePathname();
  const navLinks = [
    { href: "/coin", label: "Coin", icon: <FaBitcoin className="h-5 w-5" /> },
    {
      href: "/news",
      label: "News",
      icon: <FaRegNewspaper className="h-5 w-5" />,
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-gray-950/30 backdrop-blur-lg">
      <nav className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-white"
        >
          <FaBitcoin className="h-7 w-7 text-yellow-400" />
          <span className="hidden sm:inline">CoinNews</span>
        </Link>

        <div className="flex items-center gap-x-2 sm:gap-x-4">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-yellow-400 text-yellow-300"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                {link.icon}
                <span className="hidden md:inline">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <main className="container mx-auto flex flex-col items-center justify-center px-4 py-20 text-center sm:py-32">
        <div className="mb-8 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-1.5 text-sm text-yellow-300">
          Your All-in-One Crypto Hub
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Welcome to <span className="text-yellow-400">CoinNews</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
          Stay updated with the latest cryptocurrency prices and breaking news
          from the financial world. Choose a category below to get started.
        </p>

        <div className="mt-12 grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          <Link
            href="/coin"
            className="group rounded-xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:border-yellow-400/50 hover:bg-white/10"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-400/10 text-yellow-300 transition-colors group-hover:bg-yellow-400/20">
              <FaBitcoin className="h-7 w-7" />
            </div>
            <h2 className="text-2xl font-bold">Crypto Coins</h2>
            <p className="mt-2 text-gray-400">
              Track real-time prices, market caps, and historical data for
              thousands of cryptocurrencies.
            </p>
          </Link>

          <Link
            href="/news"
            className="group rounded-xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:border-yellow-400/50 hover:bg-white/10"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-400/10 text-yellow-300 transition-colors group-hover:bg-yellow-400/20">
              <FaRegNewspaper className="h-7 w-7" />
            </div>
            <h2 className="text-2xl font-bold">Financial News</h2>
            <p className="mt-2 text-gray-400">
              Get the latest headlines and in-depth articles on crypto, markets,
              and the global economy.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
