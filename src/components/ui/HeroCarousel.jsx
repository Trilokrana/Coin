"use client";

import React from "react";
import Autoplay from "embla-carousel-autoplay";
import { carouselArticles } from "../../app/news/data/news";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const HeroCarousel = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <Carousel
        className="w-full"
        opts={{ loop: true }}
        plugins={[
          Autoplay({
            delay: 5000,
            stopOnInteraction: false,
          }),
        ]}
      >
        <CarouselContent>
          {carouselArticles.map((article) => (
            <CarouselItem key={article.id}>
              <div className="relative h-[300px] md:h-[550px] rounded-lg overflow-hidden">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 md:p-10 text-white">
                  <span className="bg-red-600 text-white px-3 py-1 text-sm font-semibold rounded-md mb-2 inline-block">
                    {article.category}
                  </span>
                  <h1 className="text-2xl md:text-4xl font-bold leading-tight">
                    {article.title}
                  </h1>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/30 hover:bg-black/60 border-none" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/30 hover:bg-black/60 border-none" />
      </Carousel>
    </div>
  );
};

export default HeroCarousel;
