"use client";
import React, { useContext, useMemo, useState } from "react";
import { CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { HeartIcon, Loader2, LucideShoppingCart } from "lucide-react";
import toast from "react-hot-toast";
import { CartContext } from "../Context/CartContext";
import { WishlistContext } from "../Context/WishlistContext";
import { useAuth } from "../Context/AuthContext";
import { useRouter } from "next/navigation";

export default function AddToCart({
  productId,
  hideWishlistButton = false,
}: {
  productId: string;
  hideWishlistButton?: boolean;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const { setCartData, cartData } = useContext(CartContext);
  const { wishlist, addToWishlist, removeFromWishlist } =
    useContext(WishlistContext);
  const { token, isAuthenticated } = useAuth();

  const isInWishlist = wishlist.some(
    (w) => w._id === productId || w.id === productId
  );
  const [wishWorking, setWishWorking] = useState(false);
  const router = useRouter();

  const isInCart = useMemo(() => {
    const items = cartData?.data?.products ?? [];
    return items.some((item) => {
      const prod: unknown = item.product as unknown;
      if (typeof prod === "string") return prod === productId;
      // @ts-expect-error - product can have different shapes
      return prod?.id === productId || prod?._id === productId;
    });
  }, [cartData, productId]);

  async function addProductToCart() {
    if (!isAuthenticated || !token) {
      toast.error("Please sign in to add items to cart");
      router.push("/login");
      return;
    }

    setIsLoading(true);
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart`,
      {
        method: "POST",
        body: JSON.stringify({ productId }),
        headers: {
          token: token,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();
    setCartData(data);
    // await getCart();
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    data.status == "success" && toast.success(data.message);

    setIsLoading(false);
  }

  return (
    <CardFooter className="gap-1">
      {isInCart ? (
        <Button
          onClick={() => router.push("/cart")}
          className="grow"
          variant="secondary"
        >
          <LucideShoppingCart /> Go to cart
        </Button>
      ) : (
        <Button onClick={addProductToCart} className="grow">
          {isLoading ? (
            <Loader2 className="animate-spin" />
          ) : (
            <LucideShoppingCart />
          )}{" "}
          Add to cart
        </Button>
      )}
      {!hideWishlistButton && (
        <Button
          variant="ghost"
          size="icon"
          onClick={async () => {
            if (!isAuthenticated) {
              toast.error("Please sign in to manage wishlist");
              router.push("/login");
              return;
            }

            setWishWorking(true);
            try {
              if (isInWishlist) {
                await removeFromWishlist(productId);
              } else {
                await addToWishlist(productId);
              }
            } finally {
              setWishWorking(false);
            }
          }}
          disabled={wishWorking}
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isInWishlist}
        >
          {wishWorking ? (
            <Loader2 className="h-7 w-7 animate-spin" />
          ) : (
            <HeartIcon
              className={
                isInWishlist ? "h-7 w-7 text-red-500" : "h-7 w-7 text-gray-700"
              }
              stroke="currentColor"
              fill={isInWishlist ? "currentColor" : "none"}
            />
          )}
        </Button>
      )}
    </CardFooter>
  );
}
