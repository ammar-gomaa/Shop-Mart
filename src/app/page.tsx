import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="flex min-h-screen items-center justify-center">
        <header className="text-center space-y-6 px-4">
          <h1 className="text-8xl font-bold">Welcome To ShopMart</h1>
          <p className="text-2xl text-gray-600 max-w-2xl mx-auto">
            Discover the latest technology, fashion and lifestyle products. Quality guaranteed with fast
            shipping and excellent customer service
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              <Link href={"/products"}>Shop Now</Link>
            </Button>
            <Button variant="outline" size="lg">
              <Link href={"/categories"}>Browse Categories</Link>
            </Button>
          </div>
        </header>
      </div>
    </>
  );
}
