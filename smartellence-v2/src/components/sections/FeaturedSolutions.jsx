import {
  ArrowRight,
  Activity,
  BrainCircuit,
  BarChart3,
} from "lucide-react";

const solutions = [
  {
    icon: Activity,
    title: "Revenue Leakage Platform",
    description:
      "Turn Azure DevOps delivery data into executive financial intelligence. Identify hidden costs, delays and rework before they impact profitability.",
    badge: "Flagship Product",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: BarChart3,
    title: "Azure DevOps Analyzer",
    description:
      "Measure delivery performance, cycle time, engineering productivity and resource utilization with executive dashboards.",
    badge: "Analytics",
    gradient: "from-violet-500 to-indigo-500",
  },
  {
    icon: BrainCircuit,
    title: "AI Opportunity Assessment",
    description:
      "Discover where AI can reduce manual work, improve productivity and deliver measurable business outcomes.",
    badge: "AI Advisory",
    gradient: "from-blue-500 to-violet-500",
  },
];

export default function FeaturedSolutions() {
  return (
    <section className="py-28">

      <div className="mx-auto max-w-7xl px-5">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[5px] text-cyan-400 text-sm">
            Featured Solutions
          </p>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold">
            Products Built For Enterprise Teams
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-slate-400 text-lg">
            Smartellence combines consulting expertise with practical AI
            platforms that help organizations improve efficiency, reduce waste,
            and make better decisions.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {solutions.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl transition duration-500 hover:-translate-y-3 hover:border-cyan-500/40"
              >

                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.gradient}`}
                />

                <div className="p-8">

                  <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-xs text-cyan-300">
                    {item.badge}
                  </span>

                  <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800">

                    <Icon
                      className="text-cyan-400"
                      size={34}
                    />

                  </div>

                  <h3 className="mt-8 text-2xl font-bold">

                    {item.title}

                  </h3>

                  <p className="mt-5 leading-8 text-slate-400">

                    {item.description}

                  </p>

                  <button className="mt-10 flex items-center gap-2 text-cyan-400 group-hover:gap-4 transition-all">

                    Learn More

                    <ArrowRight size={18} />

                  </button>

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}