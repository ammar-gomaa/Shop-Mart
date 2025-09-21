import { CategoryI } from "@/interfaces";
import React from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

export default async function Categories() {
  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/categories`);
  const { data }: { data: CategoryI[] } = await response.json();
  console.log(data);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-4">
      {data.map((category) => (
        <Link href={`/products?category=${category._id}`} key={category._id} className="block">
          <div>
            <Card className="h-80 w-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer">
              <div className="h-48 w-full overflow-hidden">
                <Image
                  priority={true}
                  src={category.image}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  alt={category.name}
                  width={300}
                  height={300}
                />
              </div>
              <CardHeader className="flex-1 flex items-center justify-center p-4">
                <CardTitle className="text-center text-lg font-semibold line-clamp-2">
                  {category.name}
                </CardTitle>
              </CardHeader>
            </Card>
          </div>
        </Link>
      ))}
    </div>
  );
}
