import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Building, Briefcase, ShoppingBag, Factory, HardHat, BarChart3, ArrowRight, Check } from "lucide-react";
import serviceRetail from "@/assets/images/service-retail.jpg";
import serviceWarehouse from "@/assets/images/service-warehouse.jpg";
import serviceItPark from "@/assets/images/service-itpark.jpg";
import serviceConstruction from "@/assets/images/service-construction.jpg";
import serviceDetail1 from "@/assets/images/service-detail-1.jpg";
import serviceDetail3 from "@/assets/images/service-detail-3.jpg";
import heroImage from "@/assets/images/hero-new.jpg";

export default function Services() {
  const services = [
    {
      icon: Briefcase,
      title: "Office Space Leasing & Buying",
      tagline: "Workspaces that inspire productivity.",
      desc: "We help companies find fully-furnished offices, semi-furnished spaces, and bare-shell properties across prime business hubs of Indore. Whether you need a small startup hub or a large corporate floor, we have verified listings ready.",
      features: ["Furnished & Bare-shell Options", "Prime Business Hubs", "Scalable Space Solutions"],
      image: heroImage,
      align: "right"
    },
    {
      icon: Building,
      title: "IT Parks & Corporate Parks",
      tagline: "World-class infrastructure for tech giants.",
      desc: "Premium commercial campuses offering modern infrastructure, high-speed connectivity, ample parking, power backup, and compliance-ready spaces designed for IT and MNC operations.",
      features: ["Grade A Buildings", "24/7 Power & Security", "Employee-centric Amenities"],
      image: serviceItPark,
      align: "left"
    },
    {
      icon: ShoppingBag,
      title: "Retail Spaces & Showrooms",
      tagline: "Locations that drive footfall.",
      desc: "Strategically located retail properties for brands, franchises, and showrooms in high-visibility commercial areas. We analyze demographics and traffic patterns to ensure your brand gets maximum exposure.",
      features: ["High Street Locations", "Mall Spaces", "Brand Visibility Analysis"],
      image: serviceRetail,
      align: "right"
    },
    {
      icon: Factory,
      title: "Warehouses & Industrial",
      tagline: "Logistics solutions for modern supply chains.",
      desc: "Efficient logistics and industrial spaces for manufacturing, distribution, and storage needs. Located in key industrial zones like Pithampur and Dewas Naka with excellent connectivity.",
      features: ["Modern Warehousing", "Industrial Zoning", "Transport Connectivity"],
      image: serviceWarehouse,
      align: "left"
    },
    {
      icon: HardHat,
      title: "Build-to-Suit Solutions",
      tagline: "Custom-built for your unique needs.",
      desc: "We partner with developers to create customized commercial developments tailored specifically to your unique business requirements, branding guidelines, and operational workflows.",
      features: ["Custom Architecture", "Operational Efficiency", "Brand Integration"],
      image: serviceConstruction,
      align: "right"
    },
    {
      icon: BarChart3,
      title: "Commercial Consulting",
      tagline: "Data-driven investment decisions.",
      desc: "Providing market insights, rental benchmarking, financial feasibility reports, and negotiation support to help investors and businesses make informed, profitable decisions.",
      features: ["Market Feasibility", "ROI Analysis", "Legal Due Diligence"],
      image: serviceDetail1,
      align: "left"
    }
  ];

  const steps = [
    { title: "Requirement", desc: "Understanding needs" },
    { title: "Planning", desc: "Budget & Location" },
    { title: "Shortlisting", desc: "Curating options" },
    { title: "Site Visits", desc: "Physical inspection" },
    { title: "Negotiation", desc: "Best terms" },
    { title: "Documentation", desc: "Legal formalities" },
    { title: "Deal Closure", desc: "Handover keys" }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-green-100 selection:text-[#009e4d]">
      <Navbar />
      <main className="flex-1 pt-20">
        
        {/* Header */}
        <section className="bg-gray-900 text-white py-24 md:py-32 rounded-b-[4rem] relative overflow-hidden mb-12">
          <div className="absolute inset-0 z-0">
             <img src={serviceDetail3} className="w-full h-full object-cover opacity-20" alt="Service Header" />
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900" />
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
             <div className="inline-flex items-center px-4 py-2 rounded-full border border-[#009e4d]/30 bg-[#009e4d]/10 text-[#009e4d] font-bold text-sm uppercase tracking-wider mb-6 backdrop-blur-sm">
                Comprehensive Solutions
             </div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">Our Core Services</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              From finding the perfect desk to building an entire campus, we cover every aspect of commercial real estate.
            </p>
          </div>
        </section>

        {/* Detailed Service Strips */}
        <section className="pb-24">
           <div className="container mx-auto px-4 md:px-6 space-y-24 md:space-y-32">
              {services.map((service, i) => (
                 <div key={i} className={`flex flex-col ${service.align === 'left' ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 md:gap-20`}>
                    
                    {/* Content */}
                    <div className="flex-1 space-y-8">
                       <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center text-[#009e4d] shadow-sm">
                          <service.icon className="w-8 h-8" />
                       </div>
                       
                       <div className="space-y-4">
                          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">{service.title}</h2>
                          <p className="text-xl font-medium text-[#009e4d]">{service.tagline}</p>
                          <p className="text-gray-600 text-lg leading-relaxed">{service.desc}</p>
                       </div>

                       <ul className="space-y-3">
                          {service.features.map((feat, idx) => (
                             <li key={idx} className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-[#009e4d] shrink-0">
                                   <Check className="w-3.5 h-3.5 stroke-[3]" />
                                </div>
                                <span className="font-semibold text-gray-700">{feat}</span>
                             </li>
                          ))}
                       </ul>

                       <Button variant="outline" className="rounded-full px-8 h-12 border-2 border-gray-200 hover:border-[#009e4d] hover:text-[#009e4d] font-bold text-gray-600 transition-all">
                          Enquire Now <ArrowRight className="ml-2 w-4 h-4" />
                       </Button>
                    </div>

                    {/* Image */}
                    <div className="flex-1 w-full">
                       <div className="relative rounded-[3rem] overflow-hidden shadow-2xl group aspect-[4/3]">
                          <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                       </div>
                    </div>

                 </div>
              ))}
           </div>
        </section>

        {/* Updated Wave Process Flow Section */}
        <section className="py-32 bg-white relative overflow-hidden">
           <div className="container mx-auto px-4 md:px-6 relative z-10">
              <div className="text-center mb-24">
                 <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Business Process</h2>
                 <p className="text-xl text-gray-500">Seamless end-to-end execution for your property needs</p>
              </div>
              
              <div className="relative max-w-7xl mx-auto">
                 {/* Desktop Wavy Line SVG */}
                 <svg className="hidden lg:block absolute top-[50px] left-0 w-full h-[150px] -z-10" preserveAspectRatio="none" viewBox="0 0 1200 150">
                    <path d="M0,50 C150,50 150,100 300,100 C450,100 450,50 600,50 C750,50 750,100 900,100 C1050,100 1050,50 1200,50" 
                          fill="none" 
                          stroke="#009e4d" 
                          strokeWidth="2" 
                          strokeDasharray="8 4"
                          className="opacity-40" />
                 </svg>

                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-8 lg:gap-4 relative">
                    {steps.map((step, i) => (
                       <div key={i} className={`relative flex flex-col items-center text-center group transition-all duration-500 ${i % 2 === 0 ? 'lg:translate-y-0' : 'lg:translate-y-12'}`}>
                          
                          {/* Number Card */}
                          <div className="w-24 h-24 rounded-3xl bg-[#009e4d] shadow-lg shadow-green-200 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300 relative z-10">
                             <span className="text-3xl font-bold text-white">
                                {String(i + 1).padStart(2, '0')}
                             </span>
                          </div>
                          
                          {/* Content */}
                          <div className="space-y-2 px-2">
                             <h3 className="font-heading font-bold text-lg text-gray-900">
                                {String(i + 1).padStart(2, '0')}. {step.title}
                             </h3>
                             <p className="text-sm text-gray-500 leading-relaxed font-medium">
                                {step.desc}
                             </p>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}