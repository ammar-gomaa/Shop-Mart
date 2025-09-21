"use client";

import React, { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import StarIcon from "@/components/StarIcon/StarIcon";
import { formatCurrency } from "@/Helpers/formatPrice";
import AddToCart from "@/components/AddToCart/AddToCart";

interface Product {
  _id: string;
  id: string;
  title: string;
  imageCover: string;
  price: number;
  ratingsAverage: number;
  category: {
    name: string;
  };
  brand: {
    name: string;
  };
}

interface FeaturedCarouselProps {
  products: Product[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showControls?: boolean;
  showDots?: boolean;
}

export default function FeaturedCarousel({
  products,
  autoPlay = true,
  autoPlayInterval = 4000,
  showControls = true,
  showDots = true,
}: FeaturedCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  useEffect(() => {
    if (!api || !autoPlay) return;

    const interval = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext();
      } else {
        api.scrollTo(0);
      }
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [api, autoPlay, autoPlayInterval]);

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Featured Products
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Discover our handpicked selection of premium products, carefully
          chosen for their quality and popularity.
        </p>
      </div>

      <div className="relative">
        <Carousel
          setApi={setApi}
          className="w-full"
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {products.map((product, index) => (
              <CarouselItem
                key={product._id}
                className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <div className="p-1">
                  <Card className="group h-[600px] flex flex-col hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white dark:bg-gray-800 dark:border-gray-700">
                    <Link
                      href={`/products/${product.id}`}
                      className="flex-grow"
                    >
                      <div className="relative h-72 w-full overflow-hidden rounded-t-lg">
                        <Image
                          src={product.imageCover}
                          alt={product.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        />
                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                          <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">
                            #{index + 1}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
                          <div className="flex items-center gap-1">
                            <StarIcon />
                            <span className="text-xs font-medium text-gray-800 dark:text-gray-200">
                              {product.ratingsAverage}
                            </span>
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-6 space-y-4">
                        <div>
                          <h3 className="font-bold text-xl line-clamp-2 mb-2 text-gray-900 dark:text-gray-100">
                            {product.title}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                            {product.category.name} • {product.brand.name}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold text-green-600">
                            {formatCurrency(product.price)}
                          </span>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            Free shipping
                          </div>
                        </div>
                      </CardContent>
                    </Link>
                    <div className="p-6 pt-0">
                      <AddToCart productId={product.id} />
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {showControls && (
            <>
              <CarouselPrevious className="hidden md:flex -left-16 bg-white shadow-lg hover:shadow-xl" />
              <CarouselNext className="hidden md:flex -right-16 bg-white shadow-lg hover:shadow-xl" />
            </>
          )}
        </Carousel>

        {/* Custom Controls */}
        <div className="flex justify-center items-center gap-4 mt-8">
          {showDots && (
            <div className="flex space-x-2">
              {Array.from({ length: count }).map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index + 1 === current
                      ? "bg-black scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  onClick={() => api?.scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
