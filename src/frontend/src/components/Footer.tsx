import { Leaf } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  const columns = [
    {
      title: "Quick Links",
      links: ["Dashboard", "Commodities", "Forecasts", "Insights", "About Us"],
    },
    {
      title: "Resources",
      links: [
        "API Documentation",
        "Data Sources",
        "Model Methodology",
        "Research Papers",
        "FAQs",
      ],
    },
    {
      title: "Contact",
      links: [
        "support@agriprice.ai",
        "Feedback",
        "Partnership",
        "Press Kit",
        "Careers",
      ],
    },
  ];

  return (
    <footer style={{ backgroundColor: "#252525" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-7 h-7 rounded-md flex items-center justify-center"
                style={{ backgroundColor: "#2F5D2E" }}
              >
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg" style={{ color: "#EDEDED" }}>
                AgriPrice AI
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#9B9B9B" }}>
              Empowering agricultural stakeholders with AI-driven commodity
              price forecasting and market intelligence.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4
                className="font-semibold text-sm mb-3"
                style={{ color: "#EDEDED" }}
              >
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      className="text-sm hover:text-white transition-colors"
                      style={{ color: "#9B9B9B" }}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3"
          style={{ borderTop: "1px solid #3A3A3A" }}
        >
          <p className="text-sm" style={{ color: "#6B6B6B" }}>
            © {year} AgriPrice AI. All rights reserved.
          </p>
          <p className="text-sm" style={{ color: "#6B6B6B" }}>
            Built with ❤️ using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              style={{ color: "#9B9B9B" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
