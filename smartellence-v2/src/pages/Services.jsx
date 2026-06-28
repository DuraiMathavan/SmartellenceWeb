import PageHero from "../components/common/PageHero";
import FeatureCard from "../components/common/FeatureCard";
import Footer from "../components/layout/Footer";

import {
  Bot,
  Cloud,
  Database,
  Workflow,
  ShieldCheck,
  Cpu,
} from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "AI Automation",
    description: "Business process automation using AI.",
  },
  {
    icon: Cloud,
    title: "Azure AI",
    description: "Enterprise AI on Microsoft Azure.",
  },
  {
    icon: Workflow,
    title: "Azure DevOps Analytics",
    description: "Engineering performance insights.",
  },
  {
    icon: Database,
    title: "Business Intelligence",
    description: "Microsoft Fabric and Power BI solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Cloud Architecture",
    description: "Secure, scalable Azure environments.",
  },
  {
    icon: Cpu,
    title: "Custom AI Applications",
    description: "Enterprise-grade AI software development.",
  },
];

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Enterprise AI & Azure Services"
        description="Helping organizations modernize operations using AI, Azure and business intelligence."
      />

      <section className="bg-[#071120] pb-28">

        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => (

            <FeatureCard
              key={service.title}
              {...service}
            />

          ))}

        </div>

      </section>
    </>
  );
  <Footer />
}