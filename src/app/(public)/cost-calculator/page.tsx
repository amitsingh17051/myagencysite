import { pageMetadata } from "@/lib/pageMetadata";
import Calculator from "./Calculator";

export function generateMetadata() {
  return pageMetadata("/cost-calculator", {
    title: "Website & App Cost Calculator India",
    description: "Estimate website and mobile app development costs in INR or USD. Compare add-ons and delivery times for websites, SaaS platforms and AI projects.",
  });
}

export default function Page() {
  return <Calculator />;
}
