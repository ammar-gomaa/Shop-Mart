import { productI } from "@/interfaces/product";
import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import StarIcon from "@/components/StarIcon/StarIcon";
import AddToCart from "@/components/AddToCart/AddToCart";
import { Button } from "@/components/ui/button";
import FeaturedCarousel from "@/components/ProductCarousel/FeaturedCarousel";

interface ProductsProps {
  searchParams: {
    category?: string;
    brand?: string;
  };
}

export default async function Products({ searchParams }: ProductsProps) {
  const { category, brand } = await searchParams;

  // Build the API URL based on filters
  let apiUrl = `https://ecommerce.routemisr.com/api/v1/products`;

  if (category) {
    apiUrl += `?category[in]=${category}`;
  } else if (brand) {
    apiUrl += `?brand=${brand}`;
  }

  const response = await fetch(apiUrl, {
    next: {
      revalidate: 10 * 60,
    },
  });
  const { data: products }: { data: productI[] } = await response.json();

  // Determine the filter type for display
  const filterType = category ? "category" : brand ? "brand" : null;
  const isFiltered = category || brand;

  // If filter is selected but no products found
  if (isFiltered && products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
            No Products Found
          </h2>
          <p className="text-gray-600 mb-4">
            Sorry, there are no products available for this {filterType} at the
            moment.
          </p>
        </div>
        <Link href="/products">
          <Button className=" px-6 py-2 rounded-md ">View All Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Product Carousel - Show only when not filtered and has products */}
      {!isFiltered && products.length > 0 && (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
          <FeaturedCarousel
            products={products.slice(0, 8)} // Show first 8 products in carousel
            autoPlay={true}
            autoPlayInterval={5000}
            showControls={true}
            showDots={true}
          />
        </div>
      )}

      {/* Show filter info */}
      {isFiltered && products.length > 0 && (
        <div className="mb-6 flex items-center justify-between px-4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {category ? "Category" : "Brand"} Products ({products.length} items)
          </h2>
          <Link href="/products">
            <Button className="px-6 py-2 rounded-md">View All Products</Button>
          </Link>
        </div>
      )}

      {/* All Products Grid */}
      <div className="py-8">
        <div className="mb-6 px-4">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
            {isFiltered
              ? `${category ? "Category" : "Brand"} Products`
              : "All Products"}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {products.length} {products.length === 1 ? "item" : "items"}{" "}
            available
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-4">
          {products.map((product) => (
            <div key={product._id}>
              <Card className="h-full flex flex-col p-4 hover:shadow-lg transition-shadow duration-300">
                <Link href={`/products/${product.id}`} className="flex-grow">
                  <div className="h-48 w-full overflow-hidden rounded-lg mb-4">
                    <Image
                      src={product.imageCover}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      alt={product.title}
                      width={300}
                      height={300}
                      priority={true}
                    />
                  </div>
                  <CardHeader className="p-0 space-y-3">
                    <CardTitle className="line-clamp-2 text-lg leading-tight">
                      {product.title.split(" ", 2).join(" ")}
                    </CardTitle>
                    <CardDescription className="text-sm text-gray-600">
                      {product.category.name}
                    </CardDescription>
                    <CardAction className="text-sm text-gray-500">
                      {product.brand.name}
                    </CardAction>
                  </CardHeader>
                  <CardContent className="flex justify-between items-center p-0 pt-4">
                    <div className="flex gap-1 items-center">
                      <StarIcon />
                      <p className="text-sm font-medium">
                        {product.ratingsAverage}
                      </p>
                    </div>
                    <p className="text-lg font-bold text-green-600">
                      {product.price} EGP
                    </p>
                  </CardContent>
                </Link>
                <div className="pt-4 mt-auto">
                  <AddToCart productId={product.id} />
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
