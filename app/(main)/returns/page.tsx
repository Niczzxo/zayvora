import type { Metadata } from "next";
import { ReturnsPage } from "@/_pages/returns";

export const metadata: Metadata = {
  title: "Order Returns - Zayvora",
};

const ReturnRequestPage = () => <ReturnsPage />;

export default ReturnRequestPage;
