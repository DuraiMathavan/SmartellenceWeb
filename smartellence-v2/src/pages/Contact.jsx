import PageHero from "../components/common/PageHero";
import Footer from "../components/layout/Footer";
import {
  Mail,
  Phone,
  MapPin,
  
} from "lucide-react";

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Build Something Great"
        description="Have an AI, Azure or Automation project? We'd love to hear from you."
      />

      <section className="bg-[#071120] pb-24">
        <div className="mx-auto max-w-6xl px-5">

          <div className="grid gap-8 md:grid-cols-2">

            {/* Contact Details */}

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-10">

              <h2 className="text-3xl font-bold text-white">
                Get In Touch
              </h2>

              <div className="mt-10 space-y-8">

                <div className="flex items-center gap-4">
                  <Mail className="text-cyan-400" />
                  <div>
                    <p className="text-slate-400">Email</p>

                    <a
                      href="mailto:rdm@smartellence.com?subject=Website Enquiry"
                      className="text-white hover:text-cyan-400"
                    >
                      rdm@smartellence.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Phone className="text-cyan-400" />
                  <div>
                    <p className="text-slate-400">Email us for any  query</p>
                    <p className="text-white"></p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                 {/* <MapPin className="text-cyan-400" /> */}
                  <div>
                    <p className="text-slate-400"></p>
                    <p className="text-white"></p>
                  </div>
                </div>

                <div>
  <p className="text-slate-400">LinkedIn</p>

  <a
    href="https://www.linkedin.com/company/smartellence"
    target="_blank"
    rel="noopener noreferrer"
    className="text-white hover:text-cyan-400"
  >
    Follow Smartellence
  </a>
</div>

              </div>

            </div>

            {/* CTA */}

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-10 flex flex-col justify-center">

              <h2 className="text-4xl font-bold text-white">
                Ready to Start?
              </h2>

              <p className="mt-6 text-slate-400 leading-8">
                Click below to send us an email. Your default email application
                will open with our address already filled in.
              </p>

              <a
                href="mailto:rdm@smartellence.com?subject=AI Project Enquiry"
                className="mt-10 inline-flex w-fit rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-white transition hover:bg-cyan-600"
              >
                Email Smartellence
              </a>

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}
<Footer />