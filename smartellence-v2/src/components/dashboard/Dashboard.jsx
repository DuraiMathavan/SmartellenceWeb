import MetricCard from "./MetricCard";

export default function Dashboard() {
  return (
    <section className="relative -mt-20 z-20 px-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-700 bg-slate-900/90 p-8 shadow-2xl backdrop-blur">

        <h2 className="text-2xl font-bold">
          Revenue Leakage Executive Dashboard
        </h2>

        <p className="mt-2 text-slate-400">
          Example insights generated from delivery analytics.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <MetricCard
            title="Revenue Leakage"
            value="$48.5L"
            color="text-red-400"
          />

          <MetricCard
            title="Savings Opportunity"
            value="$12.4L"
            color="text-green-400"
          />

          <MetricCard
            title="Leakage Score"
            value="72"
            color="text-yellow-400"
          />
        </div>

        {/* Trend Chart Placeholder */}
        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-950 p-6">
          <h3 className="mb-4 font-semibold">Revenue Trend</h3>

          <div className="flex h-48 items-end gap-3">
            {[45, 62, 35, 78, 55, 92, 70].map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-lg bg-gradient-to-t from-blue-600 to-cyan-400"
                style={{ height: `${v}%` }}
              />
            ))}
          </div>
        </div>

        {/* Leakage Categories */}
        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-950 p-6">
          <h3 className="mb-6 font-semibold">Top Leakage Categories</h3>

          {[
            ["Rework", 80],
            ["Delays", 65],
            ["Resource Waste", 50],
            ["Scope Changes", 35],
          ].map(([label, width]) => (
            <div key={label} className="mb-5">
              <div className="mb-2 flex justify-between text-sm">
                <span>{label}</span>
                <span>{width}%</span>
              </div>

              <div className="h-3 rounded-full bg-slate-800">
                <div
                  className="h-3 rounded-full bg-blue-500"
                  style={{ width: `${width}%` }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}