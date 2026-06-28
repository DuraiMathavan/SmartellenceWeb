import PageHero from "../components/common/PageHero";
import Footer from "../components/layout/Footer";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Smartellence"
        title="Building Enterprise AI Solutions"
        description="We help organizations modernize operations with AI, Microsoft Azure, automation, analytics and cloud technologies."
      />

      <section className="bg-[#071120] pb-24">
        <div className="mx-auto max-w-7xl px-5">

          <div className="grid gap-8 md:grid-cols-2">

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8">
              <h2 className="text-3xl font-bold text-white">
                Who We Are
              </h2>

              <p className="mt-6 text-slate-400 leading-8">
                Smartellence delivers AI Automation, Azure Cloud,
                Business Intelligence and enterprise software
                solutions that improve operational efficiency and
                business performance.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8">
              <h2 className="text-3xl font-bold text-white">
                Why Smartellence
              </h2>

              <ul className="mt-6 space-y-4 text-slate-400">
                <li>✔ AI Automation</li>
                <li>✔ Microsoft Azure</li>
                <li>✔ Azure DevOps Analytics</li>
                <li>✔ Microsoft Fabric</li>
                <li>✔ Power BI</li>
                <li>✔ Enterprise Architecture</li>
              </ul>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
<Footer />