import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#071120] text-white pt-36 pb-24">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[450px] w-[450px] rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute bottom-0 right-10 h-[250px] w-[250px] rounded-full bg-violet-600/15 blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-20 pb-40">

        <div className="max-w-4xl mx-auto text-center">

          <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            Microsoft Azure • AI • Automation
          </span>

          <h1 className="mt-8 text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight tracking-tight">
            AI Automation.
            <br />
            <span className="text-[#0078D4]">
              Azure Intelligence.
            </span>
            <br />
            <span className="text-violet-400">
              Revenue Leakage Analytics. 
            </span>
          </h1>
           For Revenue Leakage Analysis visit.......<a href="https://revenue.smartellence.com" className="underline">https://revenue.smartellence.com</a><br/>
           For Delivery Analytics visit.............<a href="https://performance.smartellence.com" className="underline">https://performance.smartellence.com</a>
          <p className="mt-8 max-w-3xl mx-auto text-lg sm:text-xl text-slate-400 leading-8">
            Helping organizations automate operations,
            improve delivery performance,
            and uncover hidden revenue leakage using
            Microsoft Azure technologies.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

            <a href="mailto:rdm@smartellence.com?subject=AI Strategy Discussion">
  <Button>
    Book AI Strategy Call
  </Button>
</a>

            <a href="/products">
  <Button variant="secondary">
    Explore Solutions
  </Button>
</a>

          </div>

        </div>

      </div>

    </section>
  );
}