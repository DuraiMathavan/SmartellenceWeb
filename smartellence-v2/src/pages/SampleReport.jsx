import { ArrowLeft, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export default function SampleReport() {
  return (
    <div className="min-h-screen bg-slate-100 py-16">
      <div className="mx-auto max-w-6xl px-6">

        <Link
          to="/revenue-recovery-assessment"
          className="inline-flex items-center gap-2 text-cyan-700 hover:underline"
        >
          <ArrowLeft size={18} />
          Back
        </Link>

        <div className="mt-8 rounded-3xl bg-white p-12 shadow-2xl">

          <div className="flex items-center gap-4">
            <FileText className="text-cyan-600" size={42} />

            <div>
              <div className="text-sm uppercase tracking-[0.25em] text-slate-500">
                SAMPLE
              </div>

              <h1 className="text-4xl font-bold">
                Executive Revenue Recovery Assessment
              </h1>
            </div>
          </div>

          <hr className="my-10" />

          <section className="space-y-10">

            <div>
              <h2 className="text-2xl font-bold">
                Executive Summary
              </h2>

              <p className="mt-4 text-slate-600 leading-8">
                This sample illustrates the format of the executive report.
                Actual findings, observations and recommendations are based
                entirely on each client's business information.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <div className="rounded-xl border p-6">
                <h3 className="font-semibold">
                  Revenue Opportunity Areas
                </h3>

                <ul className="mt-4 space-y-2 text-slate-600">
                  <li>• Pricing consistency review</li>
                  <li>• Billing validation</li>
                  <li>• Contract compliance</li>
                  <li>• Operational efficiency</li>
                </ul>
              </div>

              <div className="rounded-xl border p-6">
                <h3 className="font-semibold">
                  Executive Deliverables
                </h3>

                <ul className="mt-4 space-y-2 text-slate-600">
                  <li>• Executive Summary</li>
                  <li>• Business observations</li>
                  <li>• Priority recommendations</li>
                  <li>• Recovery roadmap</li>
                </ul>
              </div>

            </div>

            <div className="rounded-2xl bg-slate-900 p-8 text-white">
              <h2 className="text-2xl font-bold">
                Executive Recommendation
              </h2>

              <p className="mt-4 leading-8 text-slate-300">
                Recommendations are prioritized based on potential business
                impact, implementation effort, and organizational context.
              </p>
            </div>

          </section>

        </div>

      </div>
    </div>
  );
}