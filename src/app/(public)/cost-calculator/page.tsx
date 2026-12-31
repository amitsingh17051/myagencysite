import { pageMetadata } from "@/lib/pageMetadata";
import Calculator from "./Calculator";

export function generateMetadata() {
  return pageMetadata("/cost-calculator", {
    title: "Project Cost Calculator",
    description: "Estimate the cost and delivery time of a website, mobile app, SaaS product or AI solution in INR or USD.",
  });
}

export default function Page() {
  return <Calculator />;
}
