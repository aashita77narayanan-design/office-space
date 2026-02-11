import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Building, Target, Network, CheckCircle, TrendingUp, Award, Clock } from "lucide-react";
import aboutHero from "@/assets/images/about-hero.jpg";
import founderYogesh from "@/assets/images/founder-yogesh.jpg";
import serviceDetail2 from "@/assets/images/service-detail-2.jpg";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-green-100 selection:text-[#009e4d]">
      <Navbar />
      <main className="flex-1 pt-20">
        
        {/* Modern Hero Section */}
        <section className="relative h-[70vh] flex items-center overflow-hidden">
           <div className="absolute inset-0 z-0">
              <img src={aboutHero} alt="Modern Office Building" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
           </div>
           
           <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
              <div className="max-w-3xl space-y-6 animate-in slide-in-from-left-8 duration-1000">
                 <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white/90 text-sm font-medium">
                    <Award className="w-4 h-4 text-[#009e4d]" />
                    <span>Since 2004</span>
                 </div>
                 <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-[1.1]">
                    Defining Indore's<br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009e4d] to-emerald-300">Commercial Skyline.</span>
                 </h1>
                 <p className="text-xl text-gray-300 leading-relaxed max-w-2xl border-l-4 border-[#009e4d] pl-6">
                    A professional commercial real estate advisory firm delivering result-oriented, client-focused solutions for over two decades.
                 </p>
              </div>
           </div>
        </section>

        {/* Founder Section - Magazine Style Layout */}
        <section className="py-32 bg-white relative overflow-hidden">
           {/* Decorative elements */}
           <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50 -skew-x-12 translate-x-32 -z-0" />
           
           <div className="container mx-auto px-4 md:px-6 relative z-10">
              <div className="grid lg:grid-cols-2 gap-20 items-center">
                 
                 {/* Image Side */}
                 <div className="relative group">
                    <div className="absolute -inset-4 bg-[#009e4d] rounded-[3rem] rotate-3 opacity-20 group-hover:rotate-6 transition-transform duration-500" />
                    <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[600px]">
                       <img src={founderYogesh} alt="Yogesh Vaishnav" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                       <div className="absolute bottom-8 left-8 text-white">
                          <p className="font-heading font-bold text-3xl">Yogesh Vaishnav</p>
                          <p className="text-white/80 font-medium">Founder & Managing Director</p>
                       </div>
                    </div>
                 </div>

                 {/* Content Side */}
                 <div className="space-y-10">
                    <div>
                       <span className="text-[#009e4d] font-bold tracking-widest text-sm uppercase mb-4 block">Meet The Leader</span>
                       <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 leading-tight">
                          "We don't just find properties.<br/>We build business foundations."
                       </h2>
                    </div>
                    
                    <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                       <p>
                          Founded by Yogesh Vaishnav, <span className="font-bold text-gray-900">Officespaceindore</span> has grown into a trusted name in Madhya Pradesh's commercial real estate sector. With over <span className="font-bold text-[#009e4d]">20 years of proven expertise</span>, we operate with a client-first approach, focusing on long-term value and transparency.
                       </p>
                       <p>
                          Yogesh brings deep market insight and strong partnerships with top developers, ensuring that every client—from startups to corporates—finds a space that fuels their growth.
                       </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8 pt-6 border-t border-gray-100">
                       <div className="space-y-1">
                          <h3 className="text-4xl font-bold text-gray-900">20+</h3>
                          <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Years Experience</p>
                       </div>
                       <div className="space-y-1">
                          <h3 className="text-4xl font-bold text-gray-900">7k+</h3>
                          <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Properties Handled</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Mission/Values Grid */}
        <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
           
           <div className="container mx-auto px-4 md:px-6 relative z-10">
              <div className="text-center max-w-3xl mx-auto mb-20">
                 <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Why We Are Different</h2>
                 <p className="text-xl text-gray-400">
                    We combine data-driven insights with a personalized human touch to deliver exceptional real estate outcomes.
                 </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                 {[
                    { icon: Target, title: "Strategic Precision", desc: "We analyze workforce trends, expansion plans, and operational needs before recommending any property." },
                    { icon: Network, title: "Unmatched Network", desc: "Exclusive access to inventory through strong relationships with leading builders and corporate park owners." },
                    { icon: CheckCircle, title: "Total Transparency", desc: "A commitment to honest, transparent professional transactions with no hidden clauses." }
                 ].map((card, i) => (
                    <div key={i} className="group p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2">
                       <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#009e4d] to-emerald-600 flex items-center justify-center text-white mb-8 shadow-lg shadow-emerald-900/50 group-hover:scale-110 transition-transform">
                          <card.icon className="w-8 h-8" />
                       </div>
                       <h3 className="text-2xl font-heading font-bold mb-4">{card.title}</h3>
                       <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">{card.desc}</p>
                    </div>
                 ))}
              </div>
           </div>
        </section>

        {/* Visual Break */}
        <section className="h-[500px] relative bg-fixed bg-center bg-cover" style={{ backgroundImage: `url(${serviceDetail2})` }}>
           <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="text-center text-white px-4">
                 <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">Ready to Grow?</h2>
                 <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
                    Join hundreds of satisfied businesses who found their perfect home with us.
                 </p>
                 <Button size="lg" className="bg-[#009e4d] hover:bg-[#008a43] text-white font-bold h-14 px-10 rounded-full shadow-xl shadow-primary/20 border-none">
                    Start Your Journey
                 </Button>
              </div>
           </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}