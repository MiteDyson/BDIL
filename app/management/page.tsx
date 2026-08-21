import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ManagementPage() {
  const team = [
    { name: "Sandeep Agarwal", role: "Managing Director", img: "sandeep_sir.jpg" },
    { name: "LT Gen Suri (Retd.)", role: "Independent Director", img: "lt_gen_suri_sir.jpg" },
    { name: "Navneet Garg", role: "Director on the Advisory Board", img: "navneetsir.jpg" },
    { name: "Raghav Agarwal", role: "Director Growth", img: "raghav_sir.jpg" },
    { name: "Rakhi Agarwal", role: "Director", img: "rakhi_maam.jpg" },
    { name: "Gopal Krishna", role: "Chief Financial Officer (CFO)", img: "gopal_sir.jpg" },
    { name: "Rahul Mittal", role: "Independent Director", img: "rahul_mital_sir.jpg" },
    { name: "Satyanarayan Parashar", role: "Independent Director", img: "satyanarayan_sir.jpg" },
  ];

  return (
    <main className="min-h-screen flex flex-col bg-black">
      <Navbar />

      {/* Hero */}
      <section className="bg-black py-24 text-center border-b border-white/10 pt-[120px] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <Badge className="mb-4 bg-accent/10 text-accent border border-accent/30 hover:bg-accent/20">Leadership</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Meet Our Team &amp; Management</h1>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            Leadership Driving Innovation &amp; Excellence. At Bharati Defence &amp; Infrastructure Limited, our team brings together decades of industry expertise, strategic vision, and operational excellence.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="flex-1 py-20 bg-[#050505]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <Card className="bg-white/5 border-white/10 overflow-hidden hover:border-accent/40 hover:shadow-[0_0_30px_rgba(57,255,20,0.1)] transition-all duration-500 group">
                  <div className="h-64 overflow-hidden">
                    <img
                      src={`https://bharatidefence.com/images/management/${member.img}`}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <CardContent className="p-5 text-center border-t border-white/5">
                    <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-accent text-sm font-medium">{member.role}</p>
                  </CardContent>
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
