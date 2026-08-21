"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

function LinkedInIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.264 5.633 5.9-5.633zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const navLinks = [
  { label: "Our Management", href: "/management" },
  { label: "Our Clients", href: "/clients" },
  { label: "Gallery", href: "/gallery" },
  { label: "Unmanned Systems", href: "/unmanned" },
];

const verticals = [
  { label: "Bharati Exicom", href: "#" },
  { label: "Bharati Unmanned", href: "/unmanned" },
  { label: "Bharati Maritime", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative bg-black text-slate-300 overflow-hidden border-t border-white/10">
      {/* Ambient glow blobs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-accent/4 rounded-full blur-[100px] pointer-events-none" />

      {/* Top strip — logo + tagline */}
      <div className="relative z-10 border-b border-white/8">
        <div className="container mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <img
              src="https://bharatidefence.com/images/50years(white).webp"
              alt="Bharati Defence Logo"
              className="h-14 object-contain mb-3"
            />
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
              Strengthening India's defence through innovation, technology, and 50+ years of engineering excellence.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex gap-3">
            <a
              href="https://www.linkedin.com/company/bharati-defence-and-infrastructure-limited/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] hover:shadow-[0_0_18px_rgba(10,102,194,0.6)] transition-all duration-300"
            >
              <LinkedInIcon />
            </a>
            <a
              href="https://x.com/BharatiDefence"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-white hover:text-black hover:border-white hover:shadow-[0_0_18px_rgba(255,255,255,0.3)] transition-all duration-300"
            >
              <XIcon />
            </a>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Col 1 – Quick Links */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-5">Quick Links</h4>
          <ul className="space-y-3">
            {navLinks.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/40 group-hover:bg-accent group-hover:shadow-[0_0_6px_#39FF14] transition-all duration-200" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 2 – Verticals */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-5">Our Verticals</h4>
          <ul className="space-y-3">
            {verticals.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="text-slate-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/40 group-hover:bg-accent group-hover:shadow-[0_0_6px_#39FF14] transition-all duration-200" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 – Contact */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-5">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li>
              <a href="mailto:info@bharatidefence.com" className="flex items-start gap-3 text-slate-400 hover:text-white transition-colors group">
                <Mail size={15} className="mt-0.5 shrink-0 text-accent/60 group-hover:text-accent transition-colors" />
                info@bharatidefence.com
              </a>
            </li>
            <li>
              <a href="tel:+912228830262" className="flex items-start gap-3 text-slate-400 hover:text-white transition-colors group">
                <Phone size={15} className="mt-0.5 shrink-0 text-accent/60 group-hover:text-accent transition-colors" />
                +91 222883 0262
              </a>
            </li>
            <li>
              <a
                href="https://maps.google.com/?q=1001+Quantum+Tower+Malad+West+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-slate-400 hover:text-white transition-colors group"
              >
                <MapPin size={15} className="mt-0.5 shrink-0 text-accent/60 group-hover:text-accent transition-colors" />
                1001, Quantum Tower, Rambaug Lane, Off S.V. Road, Malad (West), Mumbai – 400064
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4 – Map card */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-5">Head Office</h4>
          <a
            href="https://maps.google.com/?q=1001+Quantum+Tower+Malad+West+Mumbai"
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl overflow-hidden border border-white/10 hover:border-accent/40 hover:shadow-[0_0_20px_rgba(57,255,20,0.12)] transition-all duration-300 relative"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.3742!2d72.8394!3d19.1872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDExJzE0LjAiTiA3MsKwNTAnMjEuOCJF!5e0!3m2!1sen!2sin!4v1000000000000"
              width="100%"
              height="150"
              style={{ border: 0, filter: "grayscale(100%) invert(90%) brightness(0.3)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block"
            />
            <div className="absolute inset-0 flex items-end p-3 pointer-events-none">
              <span className="bg-black/70 backdrop-blur-sm text-accent text-xs font-medium px-3 py-1.5 rounded-full border border-accent/30 flex items-center gap-1.5">
                <ExternalLink size={11} /> Open in Maps
              </span>
            </div>
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/8">
        <div className="container mx-auto px-6 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <p>&copy; {new Date().getFullYear()} Bharati Defence &amp; Infrastructure Limited. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse inline-block" />
            Designed &amp; Developed in Bharat
          </p>
        </div>
      </div>
    </footer>
  );
}
