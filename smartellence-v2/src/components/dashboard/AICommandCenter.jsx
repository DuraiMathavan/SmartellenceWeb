import StatCard from "./StatCard";

export default function AICommandCenter() {
  return (
    <section className="-mt-20 relative z-20 px-5 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl rounded-3xl border border-cyan-500/20 bg-slate-900/80 backdrop-blur-2xl shadow-2xl shadow-cyan-500/10">

        {/* Header */}

        <div className="border-b border-slate-800 p-8">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-3xl font-bold">
                AI Command Center
              </h2>

              <p className="mt-2 text-slate-400">
                Executive view of AI, delivery performance and business health.
              </p>

            </div>

            <div className="rounded-full bg-green-500/20 px-4 py-2 text-green-400 text-sm">
              ● Live Demo
            </div>

          </div>

        </div>

        {/* KPI Cards */}

        <div className="grid grid-cols-1 gap-5 p-8 md:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Revenue Leakage"
            value="$2.8M"
            subtitle="+12% this quarter"
            color="text-red-400"
          />

          <StatCard
            title="Potential Savings"
            value="$650K"
            subtitle="AI recommendations"
            color="text-green-400"
          />

          <StatCard
            title="AI Agents Running"
            value="24"
            subtitle="Operational"
          />

          <StatCard
            title="Executive Health"
            value="94"
            subtitle="Excellent"
            color="text-violet-400"
          />

        </div>

        {/* Trend Chart */}

        <div className="px-8 pb-8">

          <div className="rounded-2xl border border-slate-700 bg-[#071120] p-6">

            <div className="mb-6 flex items-center justify-between">

              <h3 className="text-xl font-semibold">
                Revenue Leakage Trend
              </h3>

              <span className="text-green-400">
                ▲ 18%
              </span>

            </div>

            <div className="flex h-56 items-end gap-3">

              {[40, 60, 45, 80, 65, 95, 70, 88, 78, 100].map((height, index) => (

                <div
                  key={index}
                  className="flex-1 rounded-t-xl bg-gradient-to-t from-cyan-500 via-blue-500 to-violet-500 transition-all hover:scale-105"
                  style={{ height: `${height}%` }}
                />

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}