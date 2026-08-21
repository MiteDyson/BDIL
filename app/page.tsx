import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  const capabilities = [
    { name: "Bharati Exicom", img: "https://bharatidefence.com/images/bhartiExicom.png", link: "#" },
    { name: "Bharati Unmanned", img: "https://bharatidefence.com/images/tank.jpeg", link: "/unmanned" },
    { name: "Bharati Maritime", img: "https://bharatidefence.com/images/BharatiMaritime.png", link: "#" },
  ];

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section with Video (Exicom Design) + BDIL Content */}
      <section className="relative h-screen flex items-center bg-black overflow-hidden pt-[80px]">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        >
          <source src="https://exicom.co.in/images/homepage2.mp4" type="video/mp4" />
        </video>
        
        <div className="container mx-auto relative z-10 px-6 md:px-12 flex items-center h-full">
          <AnimatedSection className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
              Designed, Developed<br />
              <span className="text-accent">Made in Bharat</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl font-light">
              Designed for the modern battlefield, designed for Bharat.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Split Layout (Exicom Design) + BDIL About Content */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="right" className="relative h-[400px] lg:h-[500px] rounded-xl overflow-hidden shadow-[0_0_40px_rgba(57,255,20,0.15)] border border-white/10">
              <img 
                src="https://bharatidefence.com/images/about.png" 
                alt="Maritime Excellence" 
                className="w-full h-full object-cover"
              />
            </AnimatedSection>
            
            <AnimatedSection delay={0.2} direction="left">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">About Bharati Defence And Infrastructure Limited</h2>
              <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
                <p>
                  Built on a legacy of more than 50 years, Bharati Defence & Infrastructure Limited stands at the forefront of India's defence modernisation. With deep expertise across heavy engineering, tactical communications, and autonomous systems, we are committed to delivering next-generation capabilities to the Indian Armed Forces.
                </p>
                <p>
                  Rooted in the vision of Atmanirbhar Bharat, our solutions are indigenous, scalable, and built to perform in the most demanding operational environments.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Grid Layout (Exicom Design) + BDIL Capabilities Content */}
      <section className="py-24 bg-[#050505] border-t border-white/10 relative overflow-hidden">
        {/* Glow effect in background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white inline-block relative after:content-[''] after:absolute after:-bottom-4 after:left-1/2 after:-translate-x-1/2 after:w-24 after:h-1 after:bg-accent after:rounded uppercase tracking-wide">
              What We Do
            </h2>
            <p className="mt-10 text-slate-400 max-w-2xl mx-auto text-lg">
              Operating across three specialized verticals, we provide comprehensive defence solutions that span the sea, land, and air domains.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {capabilities.map((cap, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <Link href={cap.link} className="group block relative rounded-2xl overflow-hidden bg-white/5 backdrop-blur-md shadow-lg hover:shadow-[0_0_30px_rgba(57,255,20,0.2)] transition-all duration-500 hover:-translate-y-2 border border-white/10 hover:border-accent/50 aspect-square flex items-center justify-center text-center">
                  <div className="absolute inset-0">
                     <img 
                      src={cap.img} 
                      alt={cap.name} 
                      className="w-full h-full object-cover filter brightness-50 group-hover:brightness-75 group-hover:scale-110 transition-all duration-700"
                    />
                  </div>
                  
                  <div className="flex flex-col items-center justify-center gap-6 z-10 relative">
                    <h3 className="text-3xl font-bold text-white group-hover:text-accent transition-colors leading-tight drop-shadow-lg">
                      {cap.name}
                    </h3>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section (BDIL Content adapted to Exicom clean style) */}
      <section className="py-24 bg-black text-white border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Mission</h2>
            <div className="bg-white/5 backdrop-blur-xl p-8 md:p-12 rounded-2xl border border-white/10 hover:border-accent/30 transition-colors duration-500 max-w-4xl mx-auto shadow-[0_0_30px_rgba(0,0,0,0.5)]">
              <p className="text-xl md:text-2xl font-light leading-relaxed">
                To strengthen India's sovereignty by equipping our armed forces with technologically advanced, reliable, and indigenously developed defence systems. We strive to be the most trusted partner for national security.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Ecosystem Section (BDIL Content adapted to Exicom clean style) */}
      <section className="py-24 bg-[#050505] border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-white mb-6">Building India's Next Generation Defence Ecosystem</h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto">
              From advanced maritime platforms to state-of-the-art communications and autonomous systems, BDIL is shaping the future of defence technology.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
