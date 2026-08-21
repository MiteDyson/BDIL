import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ClientsPage() {
  const clients = [
    "client14.png", "client2.jpg", "client13.png", "client9.jpg",
    "ssb.png", "ITBP.png", "Nsg.png", "cisf.jpg",
    "ndrf.png", "bsf.png", "MP.png", "CRPF.png",
    "Bhabha_Atomic_Research_Centre_Logo.png", "isro.png", "newspace.jpg", "drdo.jpg",
    "client1.jpg", "client3.jpg", "client4.jpg", "client5.jpg"
  ];

  return (
    <main className="min-h-screen flex flex-col bg-black">
      <Navbar />

      <section className="bg-black py-24 text-center border-b border-white/10 pt-[120px] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <Badge className="mb-4 bg-accent/10 text-accent border border-accent/30 hover:bg-accent/20">Partners</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Valued Clients</h1>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            We proudly work with esteemed clients across defence, maritime, infrastructure, and industrial sectors. Their continued trust reflects our commitment to quality.
          </p>
        </div>
      </section>

      <section className="flex-1 py-20 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {clients.map((img, i) => (
              <AnimatedSection key={i} delay={i * 0.04}>
                <Card className="bg-white border border-white/20 hover:border-accent/60 hover:shadow-[0_0_20px_rgba(57,255,20,0.15)] flex items-center justify-center h-28 p-5 transition-all duration-300">
                  <img
                    src={`https://bharatidefence.com/images/clients/${img}`}
                    alt="Client Logo"
                    className="max-h-16 max-w-full object-contain"
                  />
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
