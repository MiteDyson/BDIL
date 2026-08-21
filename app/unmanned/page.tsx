import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { Plane, Waves, RefreshCw, Eye, Target, ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function UnmannedPage() {
  return (
    <main className="min-h-screen flex flex-col bg-black">
      <Navbar />

      {/* Hero Section – full-viewport video background */}
      <section className="relative min-h-screen flex items-center bg-black overflow-hidden pt-[80px]">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        >
          <source src="https://exicom.co.in/images/homepage2.mp4" type="video/mp4" />
        </video>
        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black pointer-events-none"></div>

        <div className="container mx-auto relative z-10 px-6 md:px-12">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Unmanned<br />
              <span className="text-accent">Systems</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl font-light leading-relaxed">
              Pioneering unmanned aerial and underwater systems combine flying drones and
              submersibles to perform high-risk intelligence gathering and tactical operations
              without risking human lives.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Key Unmanned Systems – image cards */}
      <section className="py-20 bg-[#050505] border-t border-white/10">
        <div className="container mx-auto px-6 md:px-12">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Key Unmanned Systems</h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded"></div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* UAV Card */}
            <AnimatedSection delay={0.1}>
              <div className="bg-white/5 backdrop-blur-md rounded-xl border border-white/10 h-full hover:shadow-[0_0_30px_rgba(57,255,20,0.15)] hover:border-accent/40 transition-all duration-500 group overflow-hidden">
                <div className="h-52 overflow-hidden">
                  <img
                    src="https://bharatidefence.com/images/tank.jpeg"
                    alt="Unmanned Aerial Vehicle"
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="p-8">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-5 text-accent">
                    <Plane size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Unmanned Aerial Vehicles (UAVs)</h3>
                  <p className="text-slate-400 leading-relaxed">
                    Airborne platforms like the General Atomics MQ-9 Reaper provide long-range
                    surveillance, target acquisition, and real-time aerial video feeds.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* AUV Card */}
            <AnimatedSection delay={0.2}>
              <div className="bg-white/5 backdrop-blur-md rounded-xl border border-white/10 h-full hover:shadow-[0_0_30px_rgba(57,255,20,0.15)] hover:border-accent/40 transition-all duration-500 group overflow-hidden">
                <div className="h-52 overflow-hidden">
                  <img
                    src="https://bharatidefence.com/images/BharatiMaritime.png"
                    alt="Autonomous Underwater Vehicle"
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="p-8">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-5 text-accent">
                    <Waves size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Autonomous Underwater Vehicles (AUVs)</h3>
                  <p className="text-slate-400 leading-relaxed">
                    Sub-surface drones such as the REMUS 600 map the seafloor, detect sea mines,
                    and conduct covert maritime intelligence.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Hybrid Card */}
            <AnimatedSection delay={0.3}>
              <div className="bg-white/5 backdrop-blur-md rounded-xl border border-white/10 h-full hover:shadow-[0_0_30px_rgba(57,255,20,0.15)] hover:border-accent/40 transition-all duration-500 group overflow-hidden">
                <div className="h-52 overflow-hidden">
                  <img
                    src="https://bharatidefence.com/images/bhartiExicom.png"
                    alt="Hybrid Vehicle"
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="p-8">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-5 text-accent">
                    <RefreshCw size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Hybrid Aquatic-Aerial Vehicles</h3>
                  <p className="text-slate-400 leading-relaxed">
                    Emerging cross-domain prototypes transition seamlessly between flying in the
                    air and diving underwater for complete operational coverage.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Full-width image divider */}
      <div className="relative h-72 md:h-96 overflow-hidden border-y border-white/10">
        <img
          src="https://bharatidefence.com/images/about.png"
          alt="Defence operations"
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-black flex items-center">
          <div className="container mx-auto px-6 md:px-12">
            <AnimatedSection direction="right">
              <p className="text-3xl md:text-4xl font-bold text-white max-w-2xl leading-tight">
                Designed for the most demanding <span className="text-accent">operational environments</span>
              </p>
            </AnimatedSection>
          </div>
        </div>
      </div>

      {/* Core Mission Capabilities */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-6 md:px-12">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Core Mission Capabilities</h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded"></div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <div className="flex flex-col items-center text-center p-8 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:border-accent/40 hover:shadow-[0_0_20px_rgba(57,255,20,0.1)] transition-all duration-300">
                <div className="w-16 h-16 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center mb-6 text-accent">
                  <Eye size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Reconnaissance</h3>
                <p className="text-slate-400">Gathering persistent data across contested coastal zones and open oceans.</p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="flex flex-col items-center text-center p-8 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:border-accent/40 hover:shadow-[0_0_20px_rgba(57,255,20,0.1)] transition-all duration-300">
                <div className="w-16 h-16 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center mb-6 text-accent">
                  <Target size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Surveillance</h3>
                <p className="text-slate-400">Tracking surface vessels, submarines, and underwater infrastructure.</p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="flex flex-col items-center text-center p-8 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:border-accent/40 hover:shadow-[0_0_20px_rgba(57,255,20,0.1)] transition-all duration-300">
                <div className="w-16 h-16 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center mb-6 text-accent">
                  <ShieldAlert size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Tactical Operations</h3>
                <p className="text-slate-400">Executing mine countermeasures and supporting special forces missions remotely.</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#050505] text-center relative overflow-hidden border-t border-white/10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Explore Further</h2>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-2xl max-w-4xl mx-auto hover:border-accent/30 transition-colors duration-500">
              <p className="text-xl text-slate-300 mb-8">If you'd like to explore this further, tell us:</p>
              <div className="flex flex-col md:flex-row gap-6 justify-center text-lg text-white/90">
                <div className="flex-1 bg-black/40 p-6 rounded-xl border border-white/5">
                  <span className="block font-bold text-accent mb-2">1. Tech Preference</span>
                  Are you interested in aerial tech, underwater tech, or cross-domain systems?
                </div>
                <div className="flex-1 bg-black/40 p-6 rounded-xl border border-white/5">
                  <span className="block font-bold text-accent mb-2">2. Application</span>
                  Is this for a military defense or a commercial maritime application?
                </div>
              </div>
              <div className="mt-10">
                <Link href="#" className="inline-block bg-accent text-black font-bold py-4 px-10 rounded-full hover:bg-white hover:shadow-[0_0_20px_rgba(57,255,20,0.6)] transition-all duration-300 text-lg">
                  Contact Our Experts
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
