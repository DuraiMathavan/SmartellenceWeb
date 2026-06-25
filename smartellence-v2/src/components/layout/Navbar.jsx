import Button from "../ui/Button";
export default function Navbar() {

    return (

        <header className="sticky top-0 z-50 bg-[#071120]/90 backdrop-blur border-b border-slate-800">

            <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-8">

                <h1 className="text-2xl font-bold">

                    <span className="text-[#0078D4]">
                        Smart
                    </span>

                    ellence

                </h1>

                <nav className="hidden lg:flex gap-10">

                    <a href="/">Home</a>

                    <a href="/">Services</a>

                    <a href="/">Products</a>

                    <a href="/">Case Studies</a>

                    <a href="/">Insights</a>

                    <a href="/">About</a>

                </nav>

                <Button>

                    Contact Us

                </Button>

            </div>

        </header>

    );

}