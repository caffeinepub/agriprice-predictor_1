import { Button } from "@/components/ui/button";
import { Leaf, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = ["Dashboard", "Commodities", "Forecasts", "Insights", "About"];

interface HeaderProps {
  activeNav: string;
  onNavChange: (nav: string) => void;
}

export function Header({ activeNav, onNavChange }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "#2F5D2E" }}
            >
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg" style={{ color: "#2F5D2E" }}>
              AgriPrice AI
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link}
                type="button"
                data-ocid={`nav.${link.toLowerCase()}.link`}
                onClick={() => onNavChange(link)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeNav === link
                    ? "text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
                style={activeNav === link ? { backgroundColor: "#2F5D2E" } : {}}
              >
                {link}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              data-ocid="header.login.link"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Login
            </button>
            <Button
              type="button"
              data-ocid="header.get_started.button"
              className="rounded-full px-5 py-2 text-sm font-medium text-white"
              style={{ backgroundColor: "#2F5D2E" }}
            >
              Get Started
            </Button>
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-ocid="header.mobile_menu.toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link}
              type="button"
              onClick={() => {
                onNavChange(link);
                setMobileOpen(false);
              }}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                activeNav === link ? "text-white" : "text-gray-600"
              }`}
              style={activeNav === link ? { backgroundColor: "#2F5D2E" } : {}}
            >
              {link}
            </button>
          ))}
          <div className="pt-2 flex gap-3">
            <button type="button" className="text-sm text-gray-600">
              Login
            </button>
            <Button
              type="button"
              className="rounded-full text-sm"
              style={{ backgroundColor: "#2F5D2E" }}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
