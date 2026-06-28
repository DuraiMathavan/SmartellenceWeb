import PageHero from "../components/common/PageHero";
import FeatureCard from "../components/common/FeatureCard";
import Footer from "../components/layout/Footer";

import {
  Activity,
  BrainCircuit,
  BarChart3,
} from "lucide-react";

const products = [
  {
    icon: Activity,
    title: "Revenue Leakage Platform",
    description:
      "Turn delivery data into executive financial intelligence.",
  },
  {
    icon: BarChart3,
    title: "Azure DevOps Analyzer",
    description:
      "Measure engineering productivity and delivery performance.",
  },
  {
    icon: BrainCircuit,
    title: "AI Opportunity Assessment",
    description:
      "Discover where AI can create measurable business value.",
  },
];

export default function Products() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Enterprise AI Solutions"
        description="Purpose-built products that help organizations automate operations, improve delivery performance and uncover business opportunities."
      />

      <section className="bg-[#071120] pb-28">

        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-3">

          {products.map((item) => (

            <FeatureCard
              key={item.title}
              {...item}
            />

          ))}

        </div>

      </section>
    </>
  );
}
<Footer />