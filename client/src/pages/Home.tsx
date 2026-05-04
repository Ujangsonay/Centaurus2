import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ExternalLink } from "lucide-react";

/**
 * Design Philosophy: Minimalist Futurism
 * - Pure black and white with strategic grayscale accents
 * - Playfair Display for bold headlines, Inter for body text
 * - Ample whitespace and geometric elements
 * - Smooth hover effects and subtle animations
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 md:py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663094719015/Q9HkPpH3ftKck2NQLnuHnP/centaurus-logo-CdJY338XQwErGiYZ3MnRd5.webp"
              alt="Centaurus Logo"
              className="w-10 h-10"
            />
            <span className="font-bold text-xl" style={{fontFamily: "'Playfair Display', serif"}}>CENTAURUS</span>
          </div>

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
            <Link href="/roadmap" className="text-sm font-medium hover:opacity-70 transition-opacity">
              Roadmap
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://x.com/centaurusdot"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium hover:opacity-70 transition-opacity flex items-center gap-1"
            >
              Twitter <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="relative w-full h-screen bg-cover bg-center flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663094719015/Q9HkPpH3ftKck2NQLnuHnP/centaurus-hero-bg-hyqnbWXdgp8w9hiVAXHkrX.webp')",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-white/5 backdrop-blur-sm"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight" style={{fontFamily: "'Playfair Display', serif"}}>
            The Future of Decentralized Finance
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
            Centaurus is building the next generation of blockchain infrastructure with precision, innovation, and community at its core.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button
              className="bg-black text-white hover:bg-gray-900 px-8 py-6 text-base font-medium"
              asChild
            >
              <a href="https://t.me/centaurusportal" target="_blank" rel="noopener noreferrer">
                Join Community
              </a>
            </Button>
            <Button
              variant="outline"
              className="border-2 border-black text-black hover:bg-black hover:text-white px-8 py-6 text-base font-medium"
              asChild
            >
              <Link href="/ecosystem">Explore Ecosystem</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Feature 1 */}
            <div className="space-y-4">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">01</span>
              </div>
              <h3 className="text-2xl font-bold" style={{fontFamily: "'Playfair Display', serif"}}>Precision</h3>
              <p className="text-gray-600 leading-relaxed">
                Built with institutional-grade security and technical excellence at every layer.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="space-y-4">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">02</span>
              </div>
              <h3 className="text-2xl font-bold" style={{fontFamily: "'Playfair Display', serif"}}>Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                Pioneering new standards in decentralized finance and blockchain technology.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="space-y-4">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">03</span>
              </div>
              <h3 className="text-2xl font-bold" style={{fontFamily: "'Playfair Display', serif"}}>Community</h3>
              <p className="text-gray-600 leading-relaxed">
                Owned and governed by our community, ensuring transparent and inclusive growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6" style={{fontFamily: "'Playfair Display', serif"}}>Ready to Explore?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover our tokenomics, roadmap, and ecosystem partnerships.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button
              className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-base font-medium"
              asChild
            >
              <Link href="/tokenomics">View Tokenomics</Link>
            </Button>
            <Button
              className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-base font-medium"
              asChild
            >
              <Link href="/roadmap">See Roadmap</Link>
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
