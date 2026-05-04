import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ExternalLink, CheckCircle, Circle } from "lucide-react";

/**
 * Design Philosophy: Minimalist Futurism
 * - Timeline visualization with clean geometric elements
 * - Black and white with strategic use of grays
 * - Clear milestone progression
 */

export default function Roadmap() {
  const phases = [
    {
      quarter: "Q2 2025",
      title: "Foundation Phase",
      status: "completed",
      items: [
        "Project Concept",
        "Market Research",
        "Team Formation",
        "Whitepaper v1.0",
        "Community Building",
      ],
    },
    {
      quarter: "Q3 2025",
      title: "Development Phase",
      status: "completed",
      items: [
        "Protocol Architecture",
        "Core Development",
        "Smart Contract Audit",
        "Testnet Launch",
        "Developer Documentation",
      ],
    },
    {
      quarter: "Q4 2025",
      title: "Launch Phase",
      status: "in-progress",
      items: [
        "Mainnet Launch",
        "Token Generation Event",
        "Initial DEX Listing",
        "Liquidity Bootstrapping",
        "Staking Launch",
      ],
    },
    {
      quarter: "Q1 2026",
      title: "Growth Phase",
      status: "upcoming",
      items: [
        "Ecosystem Partnerships",
        "dApp Integrations",
        "Cross-Chain Expansion",
        "Community Incentives",
        "Governance Module",
      ],
    },
    {
      quarter: "Q2 2026+",
      title: "Expansion Phase",
      status: "upcoming",
      items: [
        "Global Adoption",
        "Advanced Features",
        "Institutional Onboarding",
        "Multi-Chain Deployment",
        "Long-Term Sustainability",
      ],
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-black";
      case "in-progress":
        return "bg-gray-400";
      case "upcoming":
        return "bg-gray-200";
      default:
        return "bg-gray-100";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "Completed";
      case "in-progress":
        return "In Progress";
      case "upcoming":
        return "Upcoming";
      default:
        return "Planned";
    }
  };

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
            <Link href="/tokenomics" className="text-sm font-medium hover:opacity-70 transition-opacity">
              Tokenomics
            </Link>
            <Link href="/roadmap" className="text-sm font-medium hover:opacity-70 transition-opacity border-b-2 border-black">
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
              Project Roadmap
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our roadmap outlines the strategic milestones and development phases that will drive Centaurus toward becoming a leading force in decentralized finance.
            </p>
          </div>
        </div>
      </section>

      {/* Roadmap Visualization */}
      <section className="py-12 md:py-20 bg-gray-50 border-y border-gray-200">
        <div className="container mx-auto px-4">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663094719015/Q9HkPpH3ftKck2NQLnuHnP/centaurus-roadmap-timeline-a6rTv4LrKSgsgbNRv4Du7s.webp"
            alt="Project Roadmap Timeline"
            className="w-full h-auto rounded-lg"
          />
        </div>
      </section>

      {/* Timeline Details */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16" style={{fontFamily: "'Playfair Display', serif"}}>Detailed Timeline</h2>
          <div className="space-y-12">
            {phases.map((phase, idx) => (
              <div key={idx} className="border-l-4 border-black pl-8 relative">
                <div className="absolute -left-4 top-0 w-8 h-8 bg-white border-4 border-black rounded-full flex items-center justify-center">
                  {phase.status === "completed" && (
                    <CheckCircle className="w-4 h-4 text-black" />
                  )}
                  {phase.status !== "completed" && (
                    <Circle className="w-4 h-4 text-gray-400" />
                  )}
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold" style={{fontFamily: "'Playfair Display', serif"}}>{phase.quarter}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(
                        phase.status
                      )}`}
                    >
                      {getStatusText(phase.status)}
                    </span>
                  </div>
                  <p className="text-lg text-gray-700 font-medium">{phase.title}</p>
                </div>

                <ul className="space-y-2">
                  {phase.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3 text-gray-600">
                      <span className="text-black font-bold mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Milestones */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16" style={{fontFamily: "'Playfair Display', serif"}}>Key Milestones</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border border-gray-200 rounded-lg p-8 bg-white hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-4" style={{fontFamily: "'Playfair Display', serif"}}>Mainnet Launch</h3>
              <p className="text-gray-600 mb-4">
                The official launch of Centaurus mainnet, marking the beginning of our ecosystem's production phase.
              </p>
              <p className="font-mono text-sm text-gray-500">Q4 2025</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-8 bg-white hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-4" style={{fontFamily: "'Playfair Display', serif"}}>Token Generation Event</h3>
              <p className="text-gray-600 mb-4">
                Community members can participate in the token generation event to acquire CENTAURUS tokens.
              </p>
              <p className="font-mono text-sm text-gray-500">Q4 2025</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-8 bg-white hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-4" style={{fontFamily: "'Playfair Display', serif"}}>DEX Listing</h3>
              <p className="text-gray-600 mb-4">
                Initial listing on decentralized exchanges, enabling community trading and price discovery.
              </p>
              <p className="font-mono text-sm text-gray-500">Q4 2025</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-8 bg-white hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-4" style={{fontFamily: "'Playfair Display', serif"}}>Ecosystem Partnerships</h3>
              <p className="text-gray-600 mb-4">
                Strategic partnerships with leading DeFi protocols to expand our ecosystem capabilities.
              </p>
              <p className="font-mono text-sm text-gray-500">Q1 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 md:py-32 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-5xl font-bold mb-6" style={{fontFamily: "'Playfair Display', serif"}}>Our Vision</h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Centaurus is committed to building a sustainable, transparent, and community-driven ecosystem that empowers individuals and institutions to participate in the future of decentralized finance. Through continuous innovation and strategic partnerships, we aim to create lasting value for all stakeholders.
            </p>
            <Button
              className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-base font-medium"
              asChild
            >
              <a href="https://t.me/centaurusportal" target="_blank" rel="noopener noreferrer">
                Join Our Journey
              </a>
            </Button>
          </div>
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
