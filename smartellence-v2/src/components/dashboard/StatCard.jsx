export default function StatCard({
  title,
  value,
  subtitle,
  color = "text-cyan-400",
}) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40">

      <p className="text-sm text-slate-400">
        {title}
      </p>

      <h3 className={`mt-3 text-3xl font-bold ${color}`}>
        {value}
      </h3>

      <p className="mt-2 text-xs text-slate-500">
        {subtitle}
      </p>

    </div>
  );
}