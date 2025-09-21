import React, { useRef } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "../ui/button";
import { useAuth } from "../Context/AuthContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function Checkout({ cartId }: { cartId: string }) {
  const detailsInput = useRef<HTMLInputElement | null>(null);
  const cityInput = useRef<HTMLInputElement | null>(null);
  const phoneInput = useRef<HTMLInputElement | null>(null);
  const { token, isAuthenticated } = useAuth();
  const router = useRouter();

  async function checkoutSession() {
    if (!token || !isAuthenticated) {
      toast.error("Please sign in to proceed with checkout");
      return;
    }

    // Note: shippingAddress is not used in this function but kept for consistency
    // const shippingAddress = {
    //   details: detailsInput.current?.value,
    //   city: cityInput.current?.value,
    //   phone: phoneInput.current?.value,
    // };

    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
      {
        method: "POST",
        body: JSON.stringify({}),
        headers: {
          token: token,
          "content-type": "application/json",
        },
      }
    );

    const data = await response.json();

    console.log("Credit card checkout response:", data);

    if (data.message === "success" || data.status === "success") {
      location.href = data.session.url;
    } else {
      toast.error(data.message || "Failed to create checkout session");
    }
  }

  async function cashOnDelivery() {
    if (!token || !isAuthenticated) {
      toast.error("Please sign in to proceed with checkout");
      return;
    }

    console.log("Cash on delivery - User authenticated:", {
      token: token?.substring(0, 20) + "...",
      isAuthenticated,
      cartId,
    });

    // Validate form inputs
    if (
      !detailsInput.current?.value ||
      !cityInput.current?.value ||
      !phoneInput.current?.value
    ) {
      toast.error("Please fill in all shipping address fields");
      return;
    }

    const shippingAddress = {
      details: detailsInput.current.value,
      city: cityInput.current.value,
      phone: phoneInput.current.value,
    };

    try {
      // Use the cart-based order creation endpoint
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
        {
          method: "POST",
          body: JSON.stringify({
            shippingAddress,
          }),
          headers: {
            token: token,
            "content-type": "application/json",
          },
        }
      );

      const data = await response.json();

      console.log("Cash on delivery response:", data);

      if (data.message === "success" || data.status === "success") {
        toast.success("Order placed successfully! You will pay on delivery.");
        // Clear the form
        if (detailsInput.current) detailsInput.current.value = "";
        if (cityInput.current) cityInput.current.value = "";
        if (phoneInput.current) phoneInput.current.value = "";
        // Navigate to all orders page
        router.push("/allorders");
      } else {
        toast.error(data.message || "Failed to place order");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <>
      <Dialog>
        <form>
          <DialogTrigger asChild>
            <Button className="w-full">Proceed to Checkout</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle>Add Shipping Address</DialogTitle>
              <DialogDescription>
                Add Your Address To ship the products to.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-3">
                <Label htmlFor="city">City</Label>
                <Input ref={cityInput} id="city" />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="details">details</Label>
                <Input ref={detailsInput} id="Details" />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="phone">Phone Number</Label>
                <Input ref={phoneInput} id="phone" />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button onClick={cashOnDelivery} type="button">
                Pay on Delivery
              </Button>
              <Button
                onClick={checkoutSession}
                className="cursor-pointer"
                type="submit"
              >
                Pay on Credit Card
              </Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </>
  );
}
