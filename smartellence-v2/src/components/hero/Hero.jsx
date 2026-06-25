import Button from "../ui/Button";

export default function Hero() {

    return (

        <section className="max-w-7xl mx-auto px-8 py-24">

            <div className="max-w-3xl">

                <p className="uppercase tracking-[5px] text-[#0078D4] text-sm">

                    AI Automation • Azure Intelligence

                </p>

                <h1 className="mt-6 text-6xl leading-tight font-bold">

                    AI Automation.

                    <br />

                    Azure

                    <span className="text-[#0078D4]">

                        {" "}Intelligence.

                    </span>

                    <br />

                    Revenue Leakage

                    <span className="text-[#7C3AED]">

                        {" "}Analytics.

                    </span>

                </h1>

                <p className="mt-8 text-slate-400 text-xl">

                    Helping organizations automate operations,
                    analyze delivery performance,
                    and uncover hidden profitability using Microsoft technologies.

                </p>

                <div className="mt-10 flex gap-5">

                    <Button>

                        Book Discovery Call

                    </Button>

                    <Button variant="secondary">

                        Free Assessment

                    </Button>

                </div>

            </div>

        </section>

    );

}