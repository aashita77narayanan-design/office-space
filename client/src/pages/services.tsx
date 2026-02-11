import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Building, Briefcase, ShoppingBag, Factory, HardHat, BarChart3, ArrowRight } from "lucide-react";
import serviceRetail from "@/assets/images/service-retail.jpg";
import serviceWarehouse from "@/assets/images/service-warehouse.jpg";
import serviceItPark from "@/assets/images/service-itpark.jpg";
import serviceConstruction from "@/assets/images/service-construction.jpg";
import heroImage from "@/assets/images/hero-new.jpg"; // Using existing images where possible if new ones fail

export default function Services() {
  const services = [
    {
      icon: Briefcase,
      title: "Office Space Leasing & Buying",
      desc: "Helping companies find fully-furnished offices, semi-furnished spaces, and bare-shell properties across prime business hubs of Indore.",
      image: heroImage
    },
    {
      icon: Building,
      title: "IT Parks & Corporate Parks",
      desc: "Premium commercial campuses offering modern infrastructure, parking facilities, power backup, and compliance-ready spaces.",
      image: serviceItPark
    },
    {
      icon: ShoppingBag,
      title: "Retail Spaces & Showrooms",
      desc: "Strategically located retail properties for brands, franchises, and showrooms in high-footfall commercial areas.",
      image: serviceRetail
    },
    {
      icon: Factory,
      title: "Warehouses & Industrial",
      desc: "Efficient logistics and industrial spaces for manufacturing, distribution, and storage needs.",
      image: serviceWarehouse
    },
    {
      icon: HardHat,
      title: "Build-to-Suit Solutions",
      desc: "Customized commercial developments tailored specifically to your unique business requirements and operational workflows.",
      image: serviceConstruction
    },
    {
      icon: BarChart3,
      title: "Commercial Consulting",
      desc: "Providing market insights, rental benchmarking, financial feasibility reports, and negotiation support.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navbar />
      <main className="flex-1 pt-24">
        {/* Header */}
        <section className="bg-gray-900 text-white py-20 rounded-b-[3rem] relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
             <span className="text-[#009e4d] font-bold tracking-wider text-sm uppercase mb-4 block">What We Do</span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Our Services</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Comprehensive commercial real estate solutions tailored to your growth.
            </p>
          </div>
        </section>

        {/* Services List */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <Card key={i} className="group overflow-hidden border-none shadow-lg rounded-[2.5rem] bg-white hover:shadow-2xl transition-all duration-300">
                  <div className="h-64 overflow-hidden relative">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 w-12 h-12 bg-white/95 backdrop-blur rounded-xl flex items-center justify-center shadow-lg text-[#009e4d]">
                      <service.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-heading font-bold mb-3 group-hover:text-[#009e4d] transition-colors">{service.title}</h3>
                    <p className="text-gray-500 leading-relaxed mb-6">
                      {service.desc}
                    </p>
                    <div className="flex items-center gap-2 text-[#009e4d] font-bold cursor-pointer group/link">
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Flow */}
        <section className="py-24 bg-gray-50">
           <div className="container mx-auto px-4 md:px-6">
              <div className="text-center mb-16">
                 <h2 className="text-3xl md:text-4xl font-heading font-bold">Our Business Process</h2>
                 <p className="text-gray-500 mt-4">Seamless end-to-end execution for your property needs</p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                 {[
                   "Requirement", "Planning", "Shortlisting", "Site Visits", "Negotiation", "Documentation", "Deal Closure"
                 ].map((step, i) => (
                    <div key={i} className="relative flex flex-col items-center text-center group">
                       <div className="w-16 h-16 rounded-full bg-white border-2 border-[#009e4d] flex items-center justify-center text-xl font-bold text-[#009e4d] mb-4 shadow-sm group-hover:bg-[#009e4d] group-hover:text-white transition-colors">
                          {i + 1}
                       </div>
                       <span className="font-bold text-sm md:text-base text-gray-800">{step}</span>
                       {i !== 6 && (
                          <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 -z-10" />
                       )}
                    </div>
                 ))}
              </div>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}