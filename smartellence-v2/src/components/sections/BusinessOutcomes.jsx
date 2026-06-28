import {
  DollarSign,
  TrendingUp,
  ShieldCheck,
  Zap,
  Users,
  BrainCircuit,
} from "lucide-react";

const outcomes = [
  {
    icon: DollarSign,
    title: "Reduce Operational Costs",
    value: "$2.8M",
    subtitle: "Potential Annual Savings",
    color: "text-green-400",
  },
  {
    icon: TrendingUp,
    title: "Improve Delivery Performance",
    value: "38%",
    subtitle: "Faster Delivery",
    color: "text-cyan-400",
  },
  {
    icon: Users,
    title: "Increase Productivity",
    value: "27%",
    subtitle: "Less Manual Work",
    color: "text-blue-400",
  },
  {
    icon: ShieldCheck,
    title: "Reduce Delivery Risk",
    value: "94",
    subtitle: "Executive Health Score",
    color: "text-violet-400",
  },
  {
    icon: BrainCircuit,
    title: "AI Adoption",
    value: "18",
    subtitle: "Business Processes Automated",
    color: "text-pink-400",
  },
  {
    icon: Zap,
    title: "Automation Success",
    value: "98.7%",
    subtitle: "Successful Executions",
    color: "text-yellow-400",
  },
];

export default function BusinessOutcomes() {
  return (
    <section className="py-28 bg-gradient-to-b from-[#071120] to-slate-950">

      <div className="mx-auto max-w-7xl px-5">

        <div className="text-center">

          <p className="uppercase tracking-[6px] text-cyan-400 text-sm">
            Business Outcomes
          </p>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold">
            Technology That Delivers Measurable Results
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-slate-400 text-lg">
            We focus on outcomes that matter to executives—not just technology implementation.
          </p>

        </div>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {outcomes.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="group rounded-3xl border border-slate-800 bg-slate-900/50 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-cyan-500/40"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10">

                  <Icon
                    className="text-cyan-400"
                    size={34}
                  />

                </div>

                <h3 className="mt-8 text-2xl font-semibold text-white">

                  {item.title}

                </h3>

                <div className={`mt-6 text-5xl font-bold ${item.color}`}>

                  {item.value}

                </div>

                <p className="mt-4 text-slate-400">

                  {item.subtitle}

                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}