import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function ThankYou() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
      <div className="max-w-2xl rounded-3xl bg-white p-12 text-center shadow-2xl">

        <CheckCircle2
          className="mx-auto text-green-600"
          size={72}
        />

        <h1 className="mt-6 text-4xl font-bold text-slate-900">
          Thank You!
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          Your Revenue Recovery Assessment request has been received.
        </p>

        <p className="mt-4 text-slate-500">
          We'll review your request and contact you within approximately
          one business day.
        </p>

        <Link
          to="/"
          className="mt-10 inline-block rounded-xl bg-cyan-600 px-8 py-4 font-semibold text-white hover:bg-cyan-700"
        >
          Return to Home
        </Link>

      </div>
    </section>
  );
}