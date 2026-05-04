import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ExternalLink } from "lucide-react";

/**
 * Design Philosophy: Minimalist Futurism
 * - Professional tokenomics visualization
 * - Black and white with monospace for technical data
 * - Clear data hierarchy and institutional aesthetic
 */

export default function Tokenomics() {
  const distribution = [
    { label: "Community & Ecosystem", percentage: 30, pattern: "solid" },
    { label: "Treasury", percentage: 20, pattern: "striped" },
    { label: "Team", percentage: 15, pattern: "dotted" },
    { label: "Investors", percentage: 10, pattern: "cross" },
    { label: "Marketing & Growth", percentage: 10, pattern: "striped" },
    { label: "Advisors", percentage: 5, pattern: "dotted" },
    { label: "Liquidity", percentage: 10, pattern: "solid" },
  ];

  const tokenMetrics = [
    { label: "Total Supply", value: "1,000,000,000", unit: "TOKENS" },
    { label: "Initial Circulation", value: "250,000,000", unit: "TOKENS" },
    { label: "Vesting Period", value: "36", unit: "MONTHS" },
    { label: "Token Standard", value: "ERC-20", unit: "ETHEREUM" },
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 md:py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-70 transition-opacity">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663094719015/Q9HkPpH3ftKck2NQLnuHnP/centaurus-logo-CdJY338XQwErGiYZ3MnRd5.webp"
              alt="Centaurus Logo"
              className="w-10 h-10"
            />
            <span className="font-bold text-xl" style={{fontFamily: "'Playfair Display', serif"}}>CENTAURUS</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium hover:opacity-70 transition-opacity">
              Home
            </Link>
            <Link href="/ecosystem" className="text-sm font-medium hover:opacity-70 transition-opacity">
              Ecosystem
            </Link>
            <Link href="/tokenomics" className="text-sm font-medium hover:opacity-70 transition-opacity border-b-2 border-black">
              Tokenomics
            </Link>
            <Link href="/roadmap" className="text-sm font-medium hover:opacity-70 transition-opacity">
              Roadmap
            </Link>
          </div>

          <a
            href="https://x.com/centaurusdot"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium hover:opacity-70 transition-opacity flex items-center gap-1"
          >
            Twitter <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" style={{fontFamily: "'Playfair Display', serif"}}>
              Token Economics
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Centaurus token is designed with sustainable economics in mind, ensuring long-term value creation for our community and ecosystem participants.
            </p>
          </div>
        </div>
      </section>

      {/* Tokenomics Visualization */}
      <section className="py-12 md:py-20 bg-gray-50 border-y border-gray-200">
        <div className="container mx-auto px-4">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663094719015/Q9HkPpH3ftKck2NQLnuHnP/centaurus-tokenomics-chart-aa2mxkuEWcqCPMD4V9W3Ha.webp"
            alt="Tokenomics Distribution"
            className="w-full h-auto rounded-lg"
          />
        </div>
      </section>

      {/* Token Metrics */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16" style={{fontFamily: "'Playfair Display', serif"}}>Token Specifications</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tokenMetrics.map((metric, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <p className="text-sm text-gray-600 mb-2">{metric.label}</p>
                <p className="font-mono text-2xl font-bold mb-1">{metric.value}</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider">{metric.unit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Distribution Breakdown */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16" style={{fontFamily: "'Playfair Display', serif"}}>Token Distribution</h2>
          <div className="space-y-4">
            {distribution.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{item.label}</span>
                  <span className="font-mono font-bold">{item.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-black h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vesting Schedule */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16" style={{fontFamily: "'Playfair Display', serif"}}>Vesting Schedule</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-gray-200 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4" style={{fontFamily: "'Playfair Display', serif"}}>Team Allocation</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex justify-between">
                  <span>Initial Unlock:</span>
                  <span className="font-mono font-bold">0%</span>
                </li>
                <li className="flex justify-between">
                  <span>Cliff Period:</span>
                  <span className="font-mono font-bold">12 months</span>
                </li>
                <li className="flex justify-between">
                  <span>Vesting Period:</span>
                  <span className="font-mono font-bold">36 months</span>
                </li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4" style={{fontFamily: "'Playfair Display', serif"}}>Investor Allocation</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex justify-between">
                  <span>Initial Unlock:</span>
                  <span className="font-mono font-bold">25%</span>
                </li>
                <li className="flex justify-between">
                  <span>Cliff Period:</span>
                  <span className="font-mono font-bold">6 months</span>
                </li>
                <li className="flex justify-between">
                  <span>Vesting Period:</span>
                  <span className="font-mono font-bold">24 months</span>
                </li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4" style={{fontFamily: "'Playfair Display', serif"}}>Community Allocation</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex justify-between">
                  <span>Initial Unlock:</span>
                  <span className="font-mono font-bold">100%</span>
                </li>
                <li className="flex justify-between">
                  <span>Cliff Period:</span>
                  <span className="font-mono font-bold">None</span>
                </li>
                <li className="flex justify-between">
                  <span>Vesting Period:</span>
                  <span className="font-mono font-bold">None</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6" style={{fontFamily: "'Playfair Display', serif"}}>Join Our Community</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Be part of the Centaurus ecosystem and participate in building the future of decentralized finance.
          </p>
          <Button
            className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-base font-medium"
            asChild
          >
            <a href="https://t.me/centaurusportal" target="_blank" rel="noopener noreferrer">
              Join Telegram
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4" style={{fontFamily: "'Playfair Display', serif"}}>Centaurus</h4>
              <p className="text-sm text-gray-600">Building the future of decentralized finance.</p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/" className="text-gray-600 hover:text-black transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/ecosystem" className="text-gray-600 hover:text-black transition-colors">
                    Ecosystem
                  </Link>
                </li>
                <li>
                  <Link href="/tokenomics" className="text-gray-600 hover:text-black transition-colors">
                    Tokenomics
                  </Link>
                </li>
                <li>
                  <Link href="/roadmap" className="text-gray-600 hover:text-black transition-colors">
                    Roadmap
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Community</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="https://x.com/centaurusdot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-black transition-colors flex items-center gap-1"
                  >
                    Twitter <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://t.me/centaurusportal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-black transition-colors flex items-center gap-1"
                  >
                    Telegram <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-gray-600 hover:text-black transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-600 hover:text-black transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2024 Centaurus. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
