import {
  Cloud,
  Database,
  Brain,
  BarChart3,
  Cpu,
  Workflow,
} from "lucide-react";

const tech = [
  {
    icon: Cloud,
    title: "Microsoft Azure",
    desc: "Cloud Platform",
  },
  {
    icon: Brain,
    title: "Azure AI",
    desc: "Enterprise AI",
  },
  {
    icon: Database,
    title: "Microsoft Fabric",
    desc: "Data Intelligence",
  },
  {
    icon: BarChart3,
    title: "Power BI",
    desc: "Executive Analytics",
  },
  {
    icon: Workflow,
    title: ".NET",
    desc: "Enterprise Apps",
  },
  {
    icon: Cpu,
    title: "React",
    desc: "Modern Frontend",
  },
];

export default function TechnologyStrip() {
  return (
    <section className="py-24">

      <div className="mx-auto max-w-7xl px-5">

        <div className="text-center mb-14">

          <p className="text-cyan-400 uppercase tracking-[5px] text-sm">
            Technology Stack
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Built on Enterprise Technologies
          </h2>

          <p className="mt-5 text-slate-400 max-w-2xl mx-auto">
            We build secure, scalable AI solutions using Microsoft's cloud ecosystem.
          </p>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {tech.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/40"
              >

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10">

                  <Icon
                    size={28}
                    className="text-cyan-400"
                  />

                </div>

                <h3 className="text-xl font-semibold">

                  {item.title}

                </h3>

                <p className="mt-3 text-slate-400">

                  {item.desc}

                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}