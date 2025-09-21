"use client";

import { CartResponse } from "@/interfaces";
import { createContext, ReactNode, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

export const CartContext = createContext<{
  cartData: CartResponse | null;
  setCartData: (value: CartResponse | null) => void;
  getCart: () => void;

  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
}>({
  cartData: null,
  setCartData: () => {},
  isLoading: false,
  setIsLoading: () => {},
  getCart() {},
});

export default function CartContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [cartData, setCartData] = useState<CartResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { token, isAuthenticated } = useAuth();

  async function getCart() {
    if (!token || !isAuthenticated) {
      setCartData(null);
      setIsLoading(false);
      return;
    }

    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart`,
      {
        method: "GET",
        headers: {
          token: token,
        },
      }
    );

    const data: CartResponse = await response.json();

    setCartData(data);

    if (cartData?.data.cartOwner) {
      localStorage.setItem("userId", cartData?.data.cartOwner);
    }

    setIsLoading(false);
  }

  useEffect(() => {
    getCart();
  });

  return (
    <CartContext.Provider
      value={{ cartData, setCartData, isLoading, setIsLoading, getCart }}
    >
      {children}
    </CartContext.Provider>
  );
}
