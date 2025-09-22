"use client";

import React, { useState } from "react";
import HeroCarousel from "../../components/ui/HeroCarousel";

import {
  navCategories,
  trendingCategories,
  latestArticles,
  topRatedArticles,
} from "../news/data/news";

import { Card, CardContent } from "@/components/ui/card";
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
  <Card className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
    <CardContent className="p-0">
      <img
        src={article.imageUrl}
        alt={article.title}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 group-hover:text-red-600 transition-colors mb-2 leading-tight">
          {article.title}
        </h3>
        <p className="text-sm text-gray-500">{article.publishDate}</p>
      </div>
    </CardContent>
  </Card>
);

const TopRatedArticleCard = ({ article }) => (
  <Card className="overflow-hidden group hover:shadow-xl transition-shadow duration-300 flex flex-col md:flex-row">
    <img
      src={article.imageUrl}
      alt={article.title}
      className="w-full md:w-2/5 h-48 md:h-56 object-cover"
    />
    <CardContent className="p-6 flex flex-col justify-center">
      <h3 className="font-bold text-xl text-gray-800 group-hover:text-red-600 transition-colors mb-4">
        {article.title}
      </h3>
      <div className="flex items-center">
        <img
          src={article.author.avatarUrl}
          alt={article.author.name}
          className="w-10 h-10 rounded-full mr-4"
        />
        <div>
          <p className="font-semibold text-gray-700">{article.author.name}</p>
          <p className="text-sm text-gray-500">{article.publishDate}</p>
        </div>
      </div>
    </CardContent>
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {topRatedArticles.map((article) => (
                <TopRatedArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default News;
