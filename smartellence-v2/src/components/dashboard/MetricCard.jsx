export default function MetricCard({
  title,
  value,
  color = "text-white",
}) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5 backdrop-blur">
      <p className="text-sm text-slate-400">{title}</p>

      <h3 className={`mt-2 text-3xl font-bold ${color}`}>
        {value}
      </h3>
    </div>
  );
}