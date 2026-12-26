import type { Metadata } from "next";
import { CartPage } from "@/_pages/cart";

export const metadata: Metadata = {
  title: "Your Cart - Zayvora.com",
};

const CartRoute = () => <CartPage />;

export default CartRoute;
