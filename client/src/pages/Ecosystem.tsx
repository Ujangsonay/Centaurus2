import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, ExternalLink } from "lucide-react";

/**
 * Design Philosophy: Minimalist Futurism
 * - Network visualization with clean geometric elements
 * - Black and white with strategic use of grays
 * - Clear hierarchy and ample whitespace
 */

export default function Ecosystem() {
  const partners = [
    {
      name: "Uniswap",
      description: "Leading decentralized exchange for token trading",
      link: "https://uniswap.org",
    },
    {
      name: "Arbitrum",
      description: "Layer 2 scaling solution for Ethereum",
      link: "https://arbitrum.io",
    },
    {
      name: "Lido",
      description: "Liquid staking protocol for DeFi rewards",
      link: "https://lido.fi",
    },
    {
      name: "OpenSea",
      description: "Premier NFT marketplace and trading platform",
      link: "https://opensea.io",
    },
    {
      name: "Aave",
      description: "Decentralized lending protocol and governance",
      link: "https://aave.com",
    },
    {
      name: "Dune Analytics",
      description: "Real-time blockchain data and analytics",
      link: "https://dune.com",
    },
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
            <Link href="/ecosystem" className="text-sm font-medium hover:opacity-70 transition-opacity border-b-2 border-black">
              Ecosystem
            </Link>
            <Link href="/tokenomics" className="text-sm font-medium hover:opacity-70 transition-opacity">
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
              Ecosystem Partners
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Centaurus collaborates with leading blockchain projects and platforms to create a comprehensive ecosystem for decentralized finance. Our partnerships drive innovation and expand the possibilities of Web3.
            </p>
          </div>
        </div>
      </section>

      {/* Network Visualization */}
      <section className="py-12 md:py-20 bg-gray-50 border-y border-gray-200">
        <div className="container mx-auto px-4">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663094719015/Q9HkPpH3ftKck2NQLnuHnP/centaurus-ecosystem-pattern-aZv4vCsGQmEPc9oyLENYJw.webp"
            alt="Ecosystem Network"
            className="w-full h-auto rounded-lg"
          />
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16" style={{fontFamily: "'Playfair Display', serif"}}>Key Partners</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.map((partner, idx) => (
              <a
                key={idx}
                href={partner.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-black transition-all duration-300 block hover:bg-gray-50"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">★</span>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-2" style={{fontFamily: "'Playfair Display', serif"}}>{partner.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{partner.description}</p>
                <span className="inline-flex items-center text-sm font-medium text-black group-hover:opacity-70 transition-opacity">
                  Visit Partner <ExternalLink className="w-3 h-3 ml-2" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 md:py-32 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6" style={{fontFamily: "'Playfair Display', serif"}}>Seamless Integration</h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Our ecosystem is designed for easy integration with existing DeFi protocols, ensuring smooth interoperability and maximum utility for our community.
              </p>
              <Button
                className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-base font-medium"
                asChild
              >
                <a href="https://t.me/centaurusportal" target="_blank" rel="noopener noreferrer">
                  Join Ecosystem
                </a>
              </Button>
            </div>
            <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
              <div className="space-y-4 font-mono text-sm">
                <div className="text-green-400">
                  <span className="text-gray-500">{">"}</span> connect_ecosystem()
                </div>
                <div className="text-gray-400">
                  <span className="text-gray-500">{">"}</span> initializing partnerships...
                </div>
                <div className="text-green-400">
                  <span className="text-gray-500">{">"}</span> ✓ DeFi Protocol connected
                </div>
                <div className="text-green-400">
                  <span className="text-gray-500">{">"}</span> ✓ Layer 2 Network connected
                </div>
                <div className="text-green-400">
                  <span className="text-gray-500">{">"}</span> ✓ Staking Platform connected
                </div>
                <div className="text-gray-500 mt-4">
                  <span className="text-gray-500">{">"}</span> ecosystem_ready = true
                </div>
              </div>
            </div>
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
