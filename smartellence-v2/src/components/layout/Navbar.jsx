import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Button from "../ui/Button";
import logo from "../../assets/logo/slogo.gif";
import { Link } from "react-router-dom";



const navItems = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/products" },
  { label: "Services", path: "/services" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
  { label: "Revenue Assessment", path: "/revenue-recovery-assessment" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `transition duration-300 ${
      isActive
        ? "text-white"
        : "text-slate-400 hover:text-white"
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#071120]/80 backdrop-blur-xl border-b border-slate-800">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">

        {/* Logo */}

        <NavLink
          to="/"
          className="flex items-center gap-3"
        >
              <Link to="/" className="flex items-center gap-3">
              <img
            src={logo}
            alt="Smartellence"
            className="h-12 w-auto"
            />

            <span className="font-bold text-2xl text-white">
            SMARTELLENCE
            </span>
            </Link>

            <p className="text-xs text-slate-300">
              AI • Azure • Automation
            </p>
          
        </NavLink>

        {/* Desktop */}

        <nav className="hidden items-center gap-8 lg:flex">

          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={linkClass}
            >
              {item.label}
            </NavLink>
          ))}

        </nav>

        {/* Desktop CTA */}

        <div className="hidden lg:block">
          <a href="mailto:rdm@smartellence.com?subject=Discovery Booking">
          <Button>
            Book Discovery
          </Button>
          </a>
        </div>

        {/* Mobile */}

        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="text-white" size={30} />
          ) : (
            <Menu className="text-white" size={30} />
          )}
        </button>

      </div>

      {/* Mobile Drawer */}

      {mobileOpen && (

        <div className="border-t border-slate-800 bg-[#071120] lg:hidden">

          <div className="flex flex-col gap-5 px-6 py-6">

            {navItems.map((item) => (

              <NavLink
                key={item.label}
                to={item.path}
                className={linkClass}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>

            ))}

            <Button>
              Book Discovery
            </Button>

          </div>

        </div>

      )}

    </header>
  );
}