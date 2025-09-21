"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/components/Context/AuthContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/Helpers/formatPrice";
import { useRouter } from "next/navigation";
import { Loader2, User, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface Order {
  _id: string;
  shippingAddress: {
    details: string;
    city: string;
    phone: string;
  };
  paymentMethodType: string;
  isPaid: boolean;
  isDelivered: boolean;
  totalOrderPrice: number;
  createdAt: string;
  cartItems: Array<{
    product: {
      _id: string;
      title: string;
      imageCover: string;
    };
    count: number;
    price: number;
  }>;
}

export default function AllOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { token, isAuthenticated, user } = useAuth();
  const router = useRouter();

  const getOrders = useCallback(async () => {
    if (!token || !user || !isAuthenticated) {
      console.error("Missing authentication data:", {
        token: !!token,
        user: !!user,
        isAuthenticated,
      });
      router.push("/login");
      return;
    }

    console.log("Fetching orders for user:", user);
    console.log("User ID:", user.id);
    console.log("User _id:", user._id);
    console.log("All user properties:", Object.keys(user));

    try {
      setIsLoading(true);

      // Try different possible ID fields - check all possible variations
      let userId =
        user._id ||
        user.id ||
        (user as { userId?: string }).userId ||
        (user as { user_id?: string }).user_id;
      console.log("Using user ID:", userId);

      if (!userId || Object.keys(user).length === 0) {
        console.error("No user ID found in user object:", user);
        console.log(
          "Full user object structure:",
          JSON.stringify(user, null, 2)
        );

        // Check if user is actually authenticated
        if (!isAuthenticated || !user) {
          console.error("User is not authenticated or user object is empty");
          router.push("/login");
          return;
        }

        // Temporary fallback - use the hardcoded ID from the API example
        // TODO: Remove this once we fix the user ID issue
        userId = "6407cf6f515bdcf347c09f17";
        console.log("Using fallback user ID:", userId);
      }

      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
        {
          method: "GET",
          headers: {
            token: token,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Response status:", response.status);
      console.log("Response headers:", response.headers);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Orders API response:", data);

      // The API returns an array directly, not wrapped in a data object
      if (Array.isArray(data)) {
        setOrders(data);
        console.log("Orders loaded successfully:", data.length, "orders");
      } else if (data.status === "success" || data.message === "success") {
        setOrders(data.data || []);
      } else {
        console.error("API returned error:", data);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      console.error("Error details:", {
        message: error instanceof Error ? error.message : "Unknown error",
        stack: error instanceof Error ? error.stack : undefined,
        error: error,
      });
    } finally {
      setIsLoading(false);
    }
  }, [token, user, isAuthenticated, router]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    getOrders();
  }, [isAuthenticated, router, getOrders]);

  if (!isAuthenticated) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header with Profile Navigation */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Your Orders
                </h1>
                <p className="text-gray-600">
                  View and manage your order history
                </p>
              </div>
            </div>
            <Link href="/profile">
              <Button variant="outline" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Profile
              </Button>
            </Link>
          </div>
        </div>

        {/* Orders Content */}
        {orders.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No orders yet
                </h3>
                <p className="text-gray-600 mb-6">
                  You haven&apos;t placed any orders yet. Start shopping to see
                  your orders here.
                </p>
                <Link href="/">
                  <Button>Start Shopping</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order._id} className="border shadow-sm">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl">
                        Order #{order._id.slice(-8)}
                      </CardTitle>
                      <CardDescription className="mt-1">
                        Placed on{" "}
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">
                        {formatCurrency(order.totalOrderPrice)}
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Badge variant={order.isPaid ? "default" : "secondary"}>
                          {order.isPaid ? "Paid" : "Pending Payment"}
                        </Badge>
                        <Badge
                          variant={order.isDelivered ? "default" : "outline"}
                        >
                          {order.isDelivered ? "Delivered" : "Processing"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-gray-900">
                        Shipping Address
                      </h4>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-700">
                          {order.shippingAddress?.details ||
                            "No details provided"}
                        </p>
                        <p className="text-sm text-gray-700 mt-1">
                          {order.shippingAddress?.city || "No city provided"}
                        </p>
                        <p className="text-sm text-gray-700 mt-1">
                          Phone:{" "}
                          {order.shippingAddress?.phone || "No phone provided"}
                        </p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-gray-900">
                        Order Items
                      </h4>
                      <div className="space-y-3">
                        {order.cartItems?.map((item, index) => (
                          <div
                            key={index}
                            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                          >
                            <div className="flex-1">
                              <p className="font-medium text-sm text-gray-900">
                                {item.product?.title || "Unknown Product"}
                              </p>
                              <p className="text-xs text-gray-500">
                                Quantity: {item.count || 0}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-sm text-gray-900">
                                {formatCurrency(item.price || 0)}
                              </p>
                            </div>
                          </div>
                        )) || (
                          <p className="text-sm text-gray-500">
                            No items found
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
