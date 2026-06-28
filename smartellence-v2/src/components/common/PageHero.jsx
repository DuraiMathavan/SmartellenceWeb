export default function PageHero({
  eyebrow,
  title,
  description,
}) {
  return (
    <section className="relative overflow-hidden bg-[#071120] text-white pt-36 pb-24">

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute right-0 bottom-0 h-[250px] w-[250px] rounded-full bg-violet-500/10 blur-[120px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-5 text-center">

        <p className="uppercase tracking-[5px] text-cyan-400 text-sm">

          {eyebrow}

        </p>

        <h1 className="mt-6 text-5xl md:text-7xl font-bold text-white">

          {title}

        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-lg text-slate-400">

          {description}

        </p>

      </div>

    </section>
  );
}