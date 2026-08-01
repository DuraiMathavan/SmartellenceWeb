import { ArrowRight, FileSearch, ShieldCheck, TrendingUp } from "lucide-react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function RevenueRecoveryAssessment() {
    const formRef = useRef(null);
const navigate = useNavigate();
const scrollToForm = () => {
  formRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};
  const stats = [
    {
      icon: <FileSearch size={22} />,
      title: "Executive Assessment",
      value: "5 Business Days",
    },
    {
      icon: <TrendingUp size={22} />,
      title: "Business Focus",
      value: "Revenue Recovery",
    },
    {
      icon: <ShieldCheck size={22} />,
      title: "Secure",
      value: "Confidential Analysis",
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 opacity-95" />

        <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-8">

          <div className="max-w-3xl">

            <span className="inline-flex rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300">
              Executive Revenue Recovery Assessment
            </span>

            <h1 className="mt-8 text-5xl font-bold leading-tight lg:text-7xl">
              Recover Revenue Hidden Inside Your Business
            </h1>

            <p className="mt-8 text-xl leading-9 text-slate-300">
              Smartellence helps organizations identify revenue leakage,
              operational inefficiencies, billing inconsistencies and missed
              financial opportunities through an executive assessment backed by
              analytics and AI.
            </p>

            <div className="mt-12 flex flex-wrap gap-4">

              <button onClick={scrollToForm}>
  Request Assessment
</button>

              

<button
  onClick={() => navigate("/SampleReport")}
  className="..."
>
  View Sample Report
</button>


            </div>

          </div>

          <div className="mt-24 grid gap-6 md:grid-cols-3">

            {stats.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-800 bg-white/5 p-8 backdrop-blur"
              >
                <div className="mb-5 inline-flex rounded-xl bg-cyan-500/20 p-3 text-cyan-400">
                  {item.icon}
                </div>

                <div className="text-sm uppercase tracking-wider text-slate-400">
                  {item.title}
                </div>

                <div className="mt-2 text-2xl font-bold">
                  {item.value}
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>
      <section className="bg-white py-24">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    <div className="max-w-3xl">
      <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
        Hidden Revenue
      </span>

      <h2 className="mt-4 text-4xl font-bold text-slate-900 lg:text-5xl">
        Revenue leakage often hides in everyday business operations.
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">
        Many organizations unknowingly lose revenue through pricing
        inconsistencies, contract deviations, billing errors, inefficient
        processes, and operational gaps. Our assessment identifies areas
        worth investigating and provides an executive roadmap for
        improvement.
      </p>
    </div>

    <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

      {[
        {
          title: "Pricing & Contracts",
          text: "Identify inconsistencies between agreed pricing and invoiced amounts."
        },
        {
          title: "Billing Accuracy",
          text: "Highlight invoicing discrepancies and missed revenue opportunities."
        },
        {
          title: "Operational Efficiency",
          text: "Reveal process bottlenecks that impact profitability."
        },
        {
          title: "Revenue Assurance",
          text: "Review controls that help protect earned revenue."
        },
        {
          title: "Financial Analytics",
          text: "Executive dashboards focused on business outcomes rather than raw data."
        },
        {
          title: "Recovery Roadmap",
          text: "Prioritized recommendations to improve financial performance."
        }
      ].map((card) => (
        <div
          key={card.title}
          className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
        >
          <h3 className="text-2xl font-semibold text-slate-900">
            {card.title}
          </h3>

          <p className="mt-4 leading-7 text-slate-600">
            {card.text}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>
<section className="bg-slate-50 py-24">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    <div className="text-center max-w-3xl mx-auto">
      <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
        Assessment Process
      </span>

      <h2 className="mt-4 text-4xl font-bold text-slate-900 lg:text-5xl">
        A structured approach focused on business outcomes.
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">
        Every assessment follows a disciplined methodology designed to help
        executives understand where revenue may be leaking and where the
        greatest opportunities exist.
      </p>
    </div>

    <div className="mt-20 grid gap-8 md:grid-cols-5">

      {[
        {
          step: "01",
          title: "Discovery",
          text: "Understand business processes, objectives, and key revenue challenges."
        },
        {
          step: "02",
          title: "Secure Data",
          text: "Collect relevant business information using a secure and confidential approach."
        },
        {
          step: "03",
          title: "AI & Analytics",
          text: "Analyze operational and financial data to identify patterns and potential opportunities."
        },
        {
          step: "04",
          title: "Executive Report",
          text: "Deliver a concise executive report highlighting observations and prioritized findings."
        },
        {
          step: "05",
          title: "Recovery Roadmap",
          text: "Provide practical recommendations that support informed business decisions."
        }
      ].map((item) => (
        <div
          key={item.step}
          className="relative rounded-2xl bg-white p-8 shadow-sm border border-slate-200 hover:shadow-xl transition"
        >
          <div className="mb-6 text-5xl font-black text-cyan-100">
            {item.step}
          </div>

          <h3 className="text-xl font-bold text-slate-900">
            {item.title}
          </h3>

          <p className="mt-4 leading-7 text-slate-600">
            {item.text}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>
<section className="bg-white py-28">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

      {/* Left */}

      <div>

        <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
          Executive Deliverable
        </span>

        <h2 className="mt-4 text-5xl font-bold text-slate-900">
          Executive Report Designed for Decision Makers
        </h2>

        <p className="mt-8 text-lg leading-8 text-slate-600">
          Rather than overwhelming stakeholders with spreadsheets,
          Smartellence delivers a concise executive report highlighting
          financial observations, business impact, areas requiring attention,
          and prioritized recommendations.
        </p>

        <div className="mt-10 space-y-5">

          {[
            "Executive Summary",
            "Revenue Opportunity Areas",
            "Business Impact Analysis",
            "Key Financial Observations",
            "Priority Recommendations",
            "Executive Dashboard"
          ].map(item => (

            <div
              key={item}
              className="flex items-center gap-4 rounded-xl border border-slate-200 p-4"
            >

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-100 font-bold text-cyan-700">
                ✓
              </div>

              <span className="font-medium text-slate-800">
                {item}
              </span>

            </div>

          ))}

        </div>

      </div>

      {/* Report Mockup */}

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-2xl">

        <div className="mb-8 flex items-center justify-between">

          <div>

            <div className="text-sm uppercase tracking-wider text-slate-500">
              Smartellence
            </div>

            <h3 className="text-2xl font-bold">
              Executive Assessment Report
            </h3>

          </div>

          <div className="rounded-lg bg-cyan-500 px-4 py-2 text-white">
            CONFIDENTIAL
          </div>

        </div>

        {/* KPI Cards */}

        <div className="grid grid-cols-2 gap-4">

          <div className="rounded-xl bg-white p-5 shadow">

            <div className="text-sm text-slate-500">
              Opportunity Areas
            </div>

            <div className="mt-2 text-3xl font-bold text-cyan-600">
              12
            </div>

          </div>

          <div className="rounded-xl bg-white p-5 shadow">

            <div className="text-sm text-slate-500">
              Priority Actions
            </div>

            <div className="mt-2 text-3xl font-bold text-cyan-600">
              7
            </div>

          </div>

        </div>

        {/* Fake Chart */}

        <div className="mt-8">

          <div className="mb-4 font-semibold text-slate-700">
            Business Opportunity Overview
          </div>

          <div className="space-y-4">

            {[
              ["Pricing",70],
              ["Billing",90],
              ["Contracts",60],
              ["Operations",75],
              ["Process",45]
            ].map(([label,value])=>(

              <div key={label}>

                <div className="mb-2 flex justify-between text-sm">

                  <span>{label}</span>

                  <span>{value}%</span>

                </div>

                <div className="h-3 rounded-full bg-slate-200">

                  <div
                    className="h-3 rounded-full bg-cyan-500"
                    style={{width:`${value}%`}}
                  />

                </div>

              </div>

            ))}

          </div>

        </div>

        <div className="mt-10 rounded-xl bg-slate-900 p-6 text-white">

          <div className="text-sm uppercase tracking-wider text-cyan-300">
            Executive Summary
          </div>

          <p className="mt-3 leading-7 text-slate-300">
            This assessment highlights observations that may represent
            opportunities to improve operational efficiency and strengthen
            revenue assurance. Findings should be reviewed alongside business
            context before implementing any changes.
          </p>

        </div>

      </div>

    </div>

  </div>
</section>
<section className="bg-slate-950 py-28 text-white">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    <div className="max-w-3xl">

      <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
        Why Smartellence
      </span>

      <h2 className="mt-4 text-5xl font-bold">
        Business insight backed by technology expertise.
      </h2>

      <p className="mt-6 text-xl leading-9 text-slate-300">
        We combine business understanding, modern analytics, and Microsoft
        technologies to help organizations identify opportunities that support
        stronger financial performance and better operational decision-making.
      </p>

    </div>

    <div className="mt-20 grid gap-8 lg:grid-cols-2">

      {[
        {
          title: "Business-First Approach",
          desc: "Every engagement begins with understanding business objectives and operational realities before recommending technology."
        },
        {
          title: "AI-Assisted Analysis",
          desc: "Modern analytics help surface patterns and opportunities, while experienced professionals interpret findings in business context."
        },
        {
          title: "Enterprise Experience",
          desc: "Designed for organizations managing complex operations, multiple business units, and significant volumes of operational data."
        },
        {
          title: "Actionable Outcomes",
          desc: "Clear executive reporting with prioritized observations and practical recommendations that support informed decisions."
        }
      ].map((item) => (

        <div
          key={item.title}
          className="rounded-3xl border border-slate-800 bg-slate-900/60 p-10 transition duration-300 hover:border-cyan-500 hover:-translate-y-2"
        >

          <h3 className="text-2xl font-bold">
            {item.title}
          </h3>

          <p className="mt-5 leading-8 text-slate-300">
            {item.desc}
          </p>

        </div>

      ))}

    </div>

  </div>
</section>
<section className="bg-white py-24">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    <div className="text-center max-w-3xl mx-auto">

      <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
        Industries
      </span>

      <h2 className="mt-4 text-5xl font-bold text-slate-900">
        Supporting organizations across diverse industries.
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">
        Revenue recovery opportunities exist in every industry. Our assessment
        framework can be adapted to different operational and financial
        environments.
      </p>

    </div>

    <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

      {[
        "Manufacturing",
        "Retail",
        "Distribution",
        "Healthcare",
        "Technology",
        "Consumer Goods",
        "Logistics",
        "Professional Services"
      ].map((industry) => (

        <div
          key={industry}
          className="rounded-2xl border border-slate-200 p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
        >

          <div className="text-lg font-semibold text-slate-900">
            {industry}
          </div>

        </div>

      ))}

    </div>

  </div>
</section>
<section className="bg-slate-50 py-24">
  <div className="mx-auto max-w-5xl px-6">

    <div className="text-center">

      <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">
        Frequently Asked Questions
      </span>

      <h2 className="mt-4 text-5xl font-bold text-slate-900">
        Questions executives often ask
      </h2>

    </div>

    <div className="mt-16 space-y-6">

      {[
        {
          q:"How long does an assessment take?",
          a:"Most assessments are completed within approximately five business days after receiving the required information."
        },
        {
          q:"Do we need to install software?",
          a:"No. The assessment is designed to work with information you already maintain."
        },
        {
          q:"Is our data secure?",
          a:"Yes. Information is handled confidentially and only for the agreed assessment."
        },
        {
          q:"Will we receive recommendations?",
          a:"Yes. The executive report includes prioritized observations and practical recommendations."
        }
      ].map(item => (

        <div
          key={item.q}
          className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
        >

          <h3 className="text-xl font-semibold text-slate-900">
            {item.q}
          </h3>

          <p className="mt-4 leading-8 text-slate-600">
            {item.a}
          </p>

        </div>

      ))}

    </div>

  </div>
</section>
<section className="bg-slate-950 py-28 text-center text-white">

  <div className="mx-auto max-w-4xl px-6">

    <span className="rounded-full bg-cyan-500/20 px-5 py-2 text-cyan-300">
      Revenue Recovery Assessment
    </span>

    <h2 className="mt-8 text-5xl font-bold lg:text-6xl">
      Discover opportunities that may be hidden within your business.
    </h2>

    <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-300">
      Every organization is different. Our assessment helps you understand
      where revenue opportunities may exist and provides an executive-level
      roadmap to support better business decisions.
    </p>

    <div className="mt-12 flex flex-wrap justify-center gap-5">

      <button onClick={scrollToForm}>
  Request Assessment
</button>

      

    </div>

  </div>

</section>
<section className="border-t border-slate-200 bg-white py-10">

  <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-10 px-6 text-sm font-medium text-slate-500">

    <span>Executive Ready Reports</span>

    <span>•</span>

    <span>Confidential Assessment</span>

    <span>•</span>

    <span>AI-Assisted Analytics</span>

    <span>•</span>

    <span>Microsoft Technology Expertise</span>

  </div>

</section>
<section
  ref={formRef}
  className="bg-slate-100 py-24"
>
  <div className="mx-auto max-w-4xl rounded-3xl bg-white p-10 shadow-xl">

    <div className="mb-10">
      <h2 className="text-4xl font-bold text-slate-900">
        Request Your Executive Revenue Recovery Assessment
      </h2>

      <p className="mt-4 text-slate-600">
        Complete the form below and we'll contact you to discuss your
        assessment requirements.
      </p>
    </div>

    <form
      action="https://formsubmit.co/rdm@smartellence.com"
      method="POST"
      className="space-y-6"
    >

      <input
        type="hidden"
        name="_subject"
        value="Revenue Recovery Assessment Request"
      />

      <input
        type="hidden"
        name="_captcha"
        value="false"
      />

      <input
        type="hidden"
        name="_template"
        value="table"
      />

      <input
        type="hidden"
        name="_next"
        value="http://localhost:5173/thank-you"
      />

      <div className="grid gap-6 md:grid-cols-2">

        <input
          type="text"
          name="Company Name"
          placeholder="Company Name *"
          required
          className="rounded-xl border p-4"
        />

        <input
          type="text"
          name="Contact Name"
          placeholder="Contact Name *"
          required
          className="rounded-xl border p-4"
        />

        <input
          type="email"
          name="Business Email"
          placeholder="Business Email *"
          required
          className="rounded-xl border p-4"
        />

        <input
          type="text"
          name="Job Title"
          placeholder="Job Title"
          className="rounded-xl border p-4"
        />

        <input
          type="text"
          name="Industry"
          placeholder="Industry"
          className="rounded-xl border p-4"
        />

        <input
          type="text"
          name="Phone"
          placeholder="Phone"
          className="rounded-xl border p-4"
        />

      </div>

      <textarea
        rows="6"
        name="Business Requirement"
        placeholder="Tell us about your business and what you would like us to assess..."
        className="w-full rounded-xl border p-4"
      />

      <button
        type="submit"
        className="rounded-xl bg-cyan-600 px-8 py-4 font-semibold text-white hover:bg-cyan-700"
      >
        REQUEST MY ASSESSMENT
      </button>

      <p className="text-sm text-slate-500">
        Typical turnaround: Approximately 5 business days.
      </p>

    </form>

  </div>
</section>
    </>
  );
}