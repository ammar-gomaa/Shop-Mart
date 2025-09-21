"use client";

import { WishlistContext } from "@/components/Context/WishlistContext";
import { useAuth } from "@/components/Context/AuthContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import AddToCart from "@/components/AddToCart/AddToCart";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function WishlistPage() {
  const { wishlist, isLoading, removeFromWishlist, clearWishlist } =
    useContext(WishlistContext);
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error("Please sign in to view your wishlist");
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading your wishlist...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold tracking-tight">Wishlist</h1>
      <p className="text-muted-foreground mt-1">
        {wishlist.length} {wishlist.length === 1 ? "item" : "items"} in your
        wishlist
      </p>

      {wishlist.length === 0 ? (
        <div className="min-h-[60vh] flex flex-col items-center justify-center">
          <h2 className="text-2xl mb-3">Your Wishlist Is Empty</h2>
          <Link href={"/products"}>
            <Button>Start adding products to your wishlist</Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="flex justify-end mb-6 mt-6">
            <Button
              variant="destructive"
              onClick={async () => {
                setClearing(true);
                try {
                  await clearWishlist();
                } finally {
                  setClearing(false);
                }
              }}
              disabled={clearing}
            >
              {clearing ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                "Clear wishlist"
              )}
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map((item) => (
              <Card
                key={item._id}
                className="flex flex-col hover:shadow-md transition-shadow p-4"
              >
                <Link href={`/products/${item._id}`} className="flex-1">
                  <div className="h-48 w-full overflow-hidden rounded-md mb-4">
                    {item.imageCover && (
                      <Image
                        src={item.imageCover}
                        alt={item.title ?? "product"}
                        width={300}
                        height={300}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <CardHeader className="p-0 space-y-2">
                    <CardTitle className="text-lg line-clamp-2">
                      {item.title ?? "Product"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 pt-2 flex items-center justify-between">
                    <div className="text-sm text-gray-600">Saved item</div>
                    {item.price && (
                      <p className="text-lg font-bold text-green-600">
                        {item.price} EGP
                      </p>
                    )}
                  </CardContent>
                </Link>
                <CardFooter className="pt-4 gap-2">
                  <AddToCart productId={item._id} hideWishlistButton />
                  <Button
                    variant="secondary"
                    className="ml-auto transition-colors hover:bg-red-600 hover:text-white"
                    onClick={async () => {
                      setRemovingId(item._id);
                      try {
                        await removeFromWishlist(item._id);
                      } finally {
                        setRemovingId(null);
                      }
                    }}
                    disabled={removingId === item._id}
                  >
                    {removingId === item._id ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      "Remove"
                    )}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
