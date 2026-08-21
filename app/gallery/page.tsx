import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { Badge } from "@/components/ui/badge";

export default function GalleryPage() {
  const images = [
    "gallery_1783508419_4945.webp", "gallery_1783508413_8695.webp",
    "gallery_1783508407_7123.webp", "gallery_1783508401_5711.webp",
    "gallery_1783508391_5840.webp", "gallery_1783508366_6013.webp",
    "gallery_1783508360_5442.webp", "gallery_1783508353_9337.webp",
    "gallery_1783508324_2773.webp"
  ];

  return (
    <main className="min-h-screen flex flex-col bg-black">
      <Navbar />

      <section className="bg-black py-24 text-center border-b border-white/10 pt-[120px] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <Badge className="mb-4 bg-accent/10 text-accent border border-accent/30 hover:bg-accent/20">Media</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Gallery</h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Visuals from our recent events, tests, and deployments.
          </p>
        </div>
      </section>

      <section className="flex-1 py-20 bg-[#050505]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {images.map((img, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden aspect-[4/3] group cursor-pointer hover:border-accent/40 hover:shadow-[0_0_30px_rgba(57,255,20,0.1)] transition-all duration-500">
                  <img
                    src={`https://bharatidefence.com/uploads/gallery/${img}`}
                    alt="Gallery Image"
                    className="w-full h-full object-cover group-hover:scale-110 group-hover:brightness-110 transition-all duration-700"
                  />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
