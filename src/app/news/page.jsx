"use client";

import React, { useState } from "react";
import HeroCarousel from "../../components/ui/HeroCarousel";

import {
  navCategories,
  trendingCategories,
  latestArticles,
  topRatedArticles,
} from "../news/data/news";

import { Card} from "@/components/ui/card";
import { Search, Menu, X } from "lucide-react";

const SectionHeader = ({ title }) => (
  <h2 className="text-3xl font-bold text-gray-800 mb-6 border-l-4 border-red-500 pl-4">
    {title}
  </h2>
);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-red-600">NewsHub</div>
            <div className="hidden md:flex items-center space-x-6">
              {navCategories.map((cat) => (
                <a
                  key={cat}
                  href="#"
                  className="text-gray-600 hover:text-red-600 font-medium transition-colors"
                >
                  {cat}
                </a>
              ))}
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-4 pr-10 py-2 w-40 md:w-56 border rounded-full focus:outline-none focus:ring-2 focus:ring-red-400 transition-all"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
              <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
                <Menu className="h-6 w-6 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300 md:hidden ${
          isMenuOpen ? "opacity-70" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-bold text-lg">Menu</h2>
          <button onClick={() => setIsMenuOpen(false)}>
            <X className="h-6 w-6 text-gray-600" />
          </button>
        </div>
        <div className="p-4">
          <ul className="space-y-4">
            {navCategories.map((cat) => (
              <li key={cat}>
                <a
                  href="#"
                  className="block text-gray-700 hover:text-red-600 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {cat}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

const LatestArticleCard = ({ article }) => (
  <Card className="relative overflow-hidden group rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out h-64 border-none">
    <img
      src={article.imageUrl}
      alt={article.title}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
    <div className="absolute bottom-0 left-0 right-0 p-4">
      <h3 className="font-bold text-lg text-white transition-colors mb-1 leading-tight drop-shadow-md">
        {article.title}
      </h3>
      <p className="text-sm text-gray-200 drop-shadow-md">
        {article.publishDate}
      </p>
    </div>
  </Card>
);


const TopRatedArticleCard = ({ article }) => (
  <Card className="w-full p-0 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col h-full border">
    <div className=" relative h-48 overflow-hidden">
      <img
        src={article.imageUrl}
        alt={article.title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    </div>

    <div className="px-3 pb-2 flex flex-col flex-grow">
      <div className="flex items-center mb-4 text-sm">
        <img
          src={article.author.avatarUrl}
          alt={article.author.name}
          className="w-8 h-8 rounded-full mr-3"
        />
        <p className="text-gray-600">
          <span className="font-semibold text-gray-800">
            {article.author.name}
          </span>
          <span className="mx-2 text-gray-300">|</span>
          {article.publishDate}
        </p>
      </div>

      <h3 className="font-bold text-lg text-gray-900 leading-tight mb-2 group-hover:text-red-600 transition-colors">
        {article.title}
      </h3>
    </div>
  </Card>
);

const News = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <main>
        <HeroCarousel />

        <div className="container mx-auto px-4 py-8">
          <div className="lg:flex lg:space-x-8">
            <aside className="lg:w-1/4 mb-8 lg:mb-0">
              <SectionHeader title="Trending Categories" />
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <ul className="space-y-3">
                  {trendingCategories.map((cat) => (
                    <li key={cat}>
                      <a
                        href="#"
                        className="flex items-center text-gray-700 hover:text-red-600 font-medium transition-colors"
                      >
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                        {cat}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <section className="lg:w-3/4">
              <SectionHeader title="Latest Articles" />
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                {latestArticles.map((article) => (
                  <LatestArticleCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          </div>

          <div className="mt-16">
            <SectionHeader title="Top Rated Articles" />
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {topRatedArticles.map((article) => (
                  <TopRatedArticleCard key={article.id} article={article} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default News;
