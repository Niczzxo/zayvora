import { Metadata } from "next";
import { SignupPage as SignupPageView } from "@/_pages/signup";

export const metadata: Metadata = {
  title: "Sign Up | Zayvora",
};

export default function SignupPage() {
  return <SignupPageView />;
}
