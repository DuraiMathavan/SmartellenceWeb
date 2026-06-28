export default function FeatureCard({
  icon: Icon,
  title,
  description,
}) {
  return (
    <div className="group rounded-3xl border border-slate-800 bg-slate-900/60 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/40">

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10">

        <Icon className="text-cyan-400" size={34} />

      </div>

      <h3 className="mt-8 text-2xl font-semibold text-white">

        {title}

      </h3>

      <p className="mt-5 leading-8 text-slate-400">

        {description}

      </p>

    </div>
  );
}