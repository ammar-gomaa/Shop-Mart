"use client";

import { createContext, ReactNode, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

export interface WishlistItem {
  _id: string;
  id?: string;
  title?: string;
  imageCover?: string;
  price?: number;
}

export interface WishlistResponse {
  status?: string;
  count?: number;
  data?: WishlistItem[];
}

export const WishlistContext = createContext<{
  wishlist: WishlistItem[];
  isLoading: boolean;
  getWishlist: (silent?: boolean) => Promise<void>;
  addToWishlist: (productId: string) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  clearWishlist: () => Promise<void>;
}>({
  wishlist: [],
  isLoading: false,
  getWishlist: async () => {},
  addToWishlist: async () => {},
  removeFromWishlist: async () => {},
  clearWishlist: async () => {},
});

export default function WishlistContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { token, isAuthenticated } = useAuth();

  async function getWishlist(silent?: boolean) {
    if (!token || !isAuthenticated) {
      setWishlist([]);
      if (!silent) setIsLoading(false);
      return;
    }

    if (!silent) setIsLoading(true);
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/wishlist`,
      {
        method: "GET",
        headers: { token: token },
      }
    );
    const data: WishlistResponse = await response.json();
    setWishlist(data.data ?? []);
    if (!silent) setIsLoading(false);
  }

  async function addToWishlist(productId: string) {
    if (!token || !isAuthenticated) {
      return;
    }

    await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
      method: "POST",
      headers: { token: token, "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    await getWishlist(true);
  }

  async function removeFromWishlist(productId: string) {
    if (!token || !isAuthenticated) {
      return;
    }

    await fetch(
      `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
      {
        method: "DELETE",
        headers: { token: token },
      }
    );
    await getWishlist(true);
  }

  async function clearWishlist() {
    if (!token || !isAuthenticated) {
      return;
    }

    const ids = wishlist.map((w) => w._id);
    if (ids.length === 0) return;
    // Remove sequentially to be gentle with API
    for (const id of ids) {
      await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`, {
        method: "DELETE",
        headers: { token: token },
      });
    }
    await getWishlist(true);
  }

  useEffect(() => {
    // Load wishlist on mount
    getWishlist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        isLoading,
        getWishlist,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}
