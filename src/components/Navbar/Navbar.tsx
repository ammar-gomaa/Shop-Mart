"use client";
import React, { useContext } from "react";
import { usePathname } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../ui/navigation-menu";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { HeartIcon, Loader, ShoppingCartIcon, UserIcon } from "lucide-react";
import { Badge } from "../ui/badge";
import { CartContext } from "../Context/CartContext";
import { WishlistContext } from "../Context/WishlistContext";
import { useAuth } from "../Context/AuthContext";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

export default function Navbar() {
  const { isLoading: cartLoading, cartData } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);
  const { user, isAuthenticated, logout, isLoading: authLoading } = useAuth();
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (!pathname) return false;
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      <nav className="py-2 px-20 text-2xl font-semibold bg-gray-50 dark:bg-gray-900 shadow sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <h1>
              <Link href={"/"}>ShopMart</Link>
            </h1>

            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/products"
                      aria-current={isActive("/products") ? "page" : undefined}
                      className={
                        isActive("/products") ? "bg-black text-white" : ""
                      }
                    >
                      Products
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/categories"
                      aria-current={
                        isActive("/categories") ? "page" : undefined
                      }
                      className={
                        isActive("/categories") ? "bg-black text-white" : ""
                      }
                    >
                      Categories
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/brands"
                      aria-current={isActive("/brands") ? "page" : undefined}
                      className={
                        isActive("/brands") ? "bg-black text-white" : ""
                      }
                    >
                      Brands
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex items-center gap-2">
              <ThemeToggle />

              <DropdownMenu>
                <DropdownMenuTrigger className="outline-0">
                  <UserIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>
                    {authLoading
                      ? "Loading..."
                      : isAuthenticated
                      ? `Welcome, ${user?.name}`
                      : "My Account"}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />

                  {authLoading ? (
                    <DropdownMenuItem disabled>Loading...</DropdownMenuItem>
                  ) : isAuthenticated ? (
                    <>
                      <Link href={"/profile"}>
                        <DropdownMenuItem>Profile</DropdownMenuItem>
                      </Link>
                      <Link href={"/allorders"}>
                        <DropdownMenuItem>My Orders</DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem onClick={logout}>
                        Logout
                      </DropdownMenuItem>
                    </>
                  ) : (
                    <>
                      <Link href={"/login"}>
                        <DropdownMenuItem>Login</DropdownMenuItem>
                      </Link>
                      <Link href={"/register"}>
                        <DropdownMenuItem>Register</DropdownMenuItem>
                      </Link>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              {!authLoading && isAuthenticated && (
                <>
                  <Link href={"/wishlist"} className="p-3 relative">
                    <HeartIcon />
                    <Badge className="size-4 rounded-full flex justify-center items-center p-1 absolute top-0 end-0">
                      <span>{wishlist?.length ?? 0}</span>
                    </Badge>
                  </Link>

                  <Link href={"/cart"} className="p-3 relative">
                    <ShoppingCartIcon />
                    <Badge className="size-4 rounded-full flex justify-center items-center p-1 absolute top-0 end-0">
                      <span>
                        {cartLoading ? (
                          <Loader className="animate-spin" />
                        ) : (
                          cartData?.numOfCartItems
                        )}
                      </span>
                    </Badge>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
