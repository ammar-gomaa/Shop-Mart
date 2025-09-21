/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
"use client";
import Loading from "@/app/loading";
import { CartContext } from "@/components/Context/CartContext";
import { useAuth } from "@/components/Context/AuthContext";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/Helpers/formatPrice";
import { CartResponse } from "@/interfaces";
import { Loader2, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

import Checkout from "@/components/Checkout/Checkout";

export default function Cart() {
  const { cartData, isLoading, getCart, setCartData } = useContext(CartContext);
  const { token, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error("Please sign in to view your cart");
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const [removingId, setRemovingId] = useState<string | null>(null);
  const [updateId, setUpdateId] = useState<string | null>(null);
  const [isClearing, setIsClearing] = useState(false);

  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  cartData?.data?.products.length &&
    typeof cartData.data.products[0].product == "string" &&
    getCart();

  async function removeCartItem(productId: string) {
    if (!token || !isAuthenticated) {
      toast.error("Please sign in to manage cart");
      return;
    }

    setRemovingId(productId);

    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
      {
        method: "DELETE",
        headers: {
          token: token,
        },
      }
    );

    const data: CartResponse = await response.json();

    if (data.status === "success") {
      toast.success("Product Removed Successfully");
      setCartData(data);
    } else {
      toast.error("Something Went Wrong");
    }

    setRemovingId(null);
  }

  async function clearCart() {
    if (!token || !isAuthenticated) {
      toast.error("Please sign in to manage cart");
      return;
    }

    setIsClearing(true);

    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart/`,
      {
        method: "DELETE",
        headers: {
          token: token,
        },
      }
    );

    const data: CartResponse = await response.json();

    if (data.message === "success") {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      setCartData([]);
    } else {
      toast.error("Something Went Wrong");
    }

    setIsClearing(false);
  }

  async function updateCartItemCount(productId: string, count: number) {
    if (!token || !isAuthenticated) {
      toast.error("Please sign in to manage cart");
      return;
    }

    if (count === 0) {
      removeCartItem(productId);
    } else {
      setUpdateId(productId);

      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        {
          method: "PUT",
          body: JSON.stringify({ count }),
          headers: {
            token: token,
            "content-type": "application/json",
          },
        }
      );

      const data: CartResponse = await response.json();

      if (data.status === "success") {
        toast.success("Product Quantity Updated Successfully");
        setCartData(data);
      } else {
        toast.error("Something Went Wrong");
      }

      setUpdateId(null);
    }
  }

  return (
    <>
      {isLoading ||
      !cartData ||
      (cartData.data?.products.length &&
        typeof cartData.data.products[0].product === "string") ? (
        <Loading />
      ) : cartData?.numOfCartItems! > 0 ? (
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>
          <p className="text-muted-foreground mt-1">
            {cartData?.numOfCartItems} items in your cart
          </p>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start mt-6">
            {/* Cart Items Section */}
            <div className="lg:col-span-2 space-y-4">
              {cartData?.data.products.map((item) => (
                <div
                  className="rounded-xl border p-4 shadow-sm bg-card "
                  key={item._id}
                >
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <Image
                      width={400}
                      height={400}
                      src={item.product.imageCover}
                      alt={item.product.title}
                      className="w-24 h-24 rounded-lg object-cover md:w-28 md:h-28 shrink-0"
                    />

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-base md:text-lg line-clamp-2">
                            {item.product.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {item.product.brand.name} •{" "}
                            {item.product.category.name}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="font-semibold">
                            {formatCurrency(item.price)}
                          </div>
                        </div>
                      </div>

                      {/* Quantity Controls and Remove Button */}
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            aria-label="decrease"
                            onClick={() =>
                              updateCartItemCount(
                                item.product._id,
                                item.count - 1
                              )
                            }
                            disabled={
                              updateId === item.product.id || item.count === 1
                            }
                            className="size-8 rounded-lg border hover:bg-accent flex items-center justify-center"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-medium">
                            {updateId === item.product.id ? (
                              <Loader2 className="animate-spin" />
                            ) : (
                              item.count
                            )}
                          </span>
                          <button
                            aria-label="increase"
                            onClick={() =>
                              updateCartItemCount(
                                item.product._id,
                                item.count + 1
                              )
                            }
                            disabled={updateId === item.product.id}
                            className="size-8 rounded-lg border hover:bg-accent flex items-center justify-center"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => removeCartItem(item.product.id)}
                          aria-label="remove"
                          disabled={removingId === item.product.id}
                          type="button"
                          className="text-destructive hover:underline text-sm cursor-pointer flex gap-1 items-center"
                        >
                          {removingId === item.product.id && (
                            <Loader2 className="animate-spin size-3" />
                          )}{" "}
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Section */}
            <div className="lg:col-span-1">
              <div className="sticky top-4">
                <div className="rounded-xl border p-5 shadow-sm bg-card">
                  <h2 className="text-lg font-semibold">Order Summary</h2>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground text-sm">
                        Subtotal ({cartData?.numOfCartItems} items)
                      </span>
                      <span className="font-semibold">
                        {formatCurrency(cartData?.data.totalCartPrice!)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Shipping
                      </span>
                      <span className="text-emerald-600 font-medium">Free</span>
                    </div>
                  </div>

                  <div className="my-4 border-t" />

                  <div className="flex items-center justify-between mb-6">
                    <span className="text-lg font-semibold">Total</span>
                    <span className="text-lg font-bold">
                      {formatCurrency(cartData?.data.totalCartPrice!)}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <Checkout cartId={cartData.cartId!} />

                    <Link href={"/products"}>
                      <button className="w-full text-muted-foreground hover:text-foreground py-2 transition-colors">
                        Continue Shopping
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
              <Button
                onClick={() => clearCart()}
                variant={"outline"}
                className="text-destructive hover:text-destructive mt-2 flex ms-auto"
              >
                {isClearing ? <Loader2 className="animate-spin" /> : <Trash2 />}{" "}
                Clear Cart
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-[60vh] flex flex-col items-center justify-center">
          <h2 className="text-2xl mb-3  ">Your Cart Is Empty</h2>
          <Link href={"/products"}>
            <Button>Start adding products to your cart</Button>
          </Link>
        </div>
      )}
    </>
  );
}
