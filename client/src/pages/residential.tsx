import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home as HomeIcon, Check, Heart, Shield, TrendingUp, Sparkles, ArrowRight } from "lucide-react";
import residentialBuilding from "@/assets/images/residential-building.jpg";
import residentialFamily from "@/assets/images/residential-family.jpg";
import heroImage from "@/assets/images/hero-new.jpg";

export default function Residential() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-blue-100 selection:text-blue-600">
      <Navbar />
      <main className="flex-1 pt-20">
        
        {/* Header - Distinct Blue Theme */}
        <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-24 md:py-32 rounded-b-[4rem] relative overflow-hidden">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
           <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
           
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
             <div className="inline-flex items-center px-4 py-2 rounded-full border border-blue-300/30 bg-blue-500/10 text-blue-200 font-bold text-sm uppercase tracking-wider mb-6 backdrop-blur-sm">
                <HomeIcon className="w-4 h-4 mr-2" />
                Residential Venture
             </div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">Sastamakan.com</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto font-light">
              Making the dream of home ownership accessible, affordable, and transparent for everyone in Indore.
            </p>
          </div>
        </section>

        {/* Hero Section */}
        <section className="py-24 bg-white">
           <div className="container mx-auto px-4 md:px-6">
              <div className="grid lg:grid-cols-2 gap-20 items-center">
                 
                 {/* Content */}
                 <div className="space-y-10 order-2 lg:order-1">
                    <div>
                       <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
                          Expertise Beyond Commercial
                       </h2>
                       <p className="text-lg text-gray-600 leading-relaxed">
                          To serve residential buyers, Yogesh Vaishnav also leads <span className="font-bold text-blue-600">Sastamakan.com</span> — a trusted platform focused on affordable housing. 
                       </p>
                       <p className="text-lg text-gray-600 leading-relaxed mt-4">
                          We believe that finding a home shouldn't be complicated or overpriced. This dual expertise ensures a complete property ecosystem for our clients, from their office to their home.
                       </p>
                    </div>
                    
                    <div className="bg-blue-50/50 border border-blue-100 p-8 rounded-[2.5rem] space-y-6 hover:shadow-lg transition-shadow duration-300">
                       <h3 className="font-bold text-xl text-blue-900 flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-blue-500" />
                          We Help Buyers Find:
                       </h3>
                       <div className="grid sm:grid-cols-2 gap-4">
                          {[
                             "Budget-friendly homes",
                             "Modern Residential flats",
                             "Affordable housing projects",
                             "Value-driven investments",
                             "Prime Locations",
                             "Legal Verification"
                          ].map((item, i) => (
                             <div key={i} className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                   <Check className="w-3.5 h-3.5 text-blue-600 stroke-[3]" />
                                </div>
                                <span className="text-gray-700 font-medium">{item}</span>
                             </div>
                          ))}
                       </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                       <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-10 h-14 shadow-lg shadow-blue-200 font-bold text-lg">
                          Visit Sastamakan.com
                       </Button>
                       <Button size="lg" variant="outline" className="border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 rounded-full px-10 h-14 font-bold text-lg text-gray-600">
                          Contact Sales
                       </Button>
                    </div>
                 </div>

                 {/* Image Composition */}
                 <div className="relative order-1 lg:order-2">
                    <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl h-[600px] border-8 border-white">
                       <img src={residentialFamily} alt="Happy Family" className="w-full h-full object-cover" />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                       <div className="absolute bottom-8 left-8 text-white">
                          <p className="text-3xl font-heading font-bold">Your Dream Home</p>
                          <p className="text-lg text-blue-100">Is closer than you think.</p>
                       </div>
                    </div>
                    
                    {/* Floating Elements */}
                    <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-50 rounded-full -z-10 blur-3xl" />
                    <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-indigo-50 rounded-full -z-10 blur-3xl" />
                    
                    {/* Stat Card */}
                    <div className="absolute top-12 -left-12 bg-white p-6 rounded-[2rem] shadow-xl animate-in slide-in-from-left-4 duration-1000 hidden md:block z-20 max-w-[200px]">
                       <div className="space-y-2">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-2">
                             <Heart className="w-6 h-6 fill-blue-600" />
                          </div>
                          <p className="font-bold text-gray-900 text-lg">Trusted by Families</p>
                          <p className="text-sm text-gray-500">Helping thousands find their perfect nest.</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 bg-gray-50">
           <div className="container mx-auto px-4 md:px-6">
              <div className="grid md:grid-cols-3 gap-8">
                 {[
                    { icon: Shield, title: "Secure Investments", desc: "Every property is vetted for legal compliance and clear titles." },
                    { icon: TrendingUp, title: "High Appreciation", desc: "Properties located in high-growth corridors of Indore." },
                    { icon: Heart, title: "Community Living", desc: "Projects with parks, clubs, and safe environments for families." }
                 ].map((card, i) => (
                    <Card key={i} className="p-10 border-none shadow-lg rounded-[2.5rem] hover:-translate-y-2 transition-transform duration-300 group">
                       <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                          <card.icon className="w-8 h-8" />
                       </div>
                       <h3 className="text-2xl font-heading font-bold mb-4 text-gray-900">{card.title}</h3>
                       <p className="text-gray-500 leading-relaxed text-lg">{card.desc}</p>
                    </Card>
                 ))}
              </div>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}