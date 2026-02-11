import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Building2, Briefcase, ShoppingBag, Factory, HardHat, 
  BarChart3, ArrowRight, CheckCircle2, Zap, Trophy, Users, Globe, Search 
} from "lucide-react";
import serviceRetail from "@/assets/images/service-retail.jpg";
import serviceWarehouse from "@/assets/images/service-warehouse.jpg";
import serviceItPark from "@/assets/images/service-itpark.jpg";
import serviceConstruction from "@/assets/images/service-construction.jpg";
import serviceConsulting from "@/assets/images/service-consulting.jpg";
import serviceOffice from "@/assets/images/service-office.jpg";

export default function Services() {
  const services = [
    {
      icon: Briefcase,
      title: "Office Leasing & Buying",
      tagline: "Workspaces that inspire success",
      desc: "From agile startups to global HQs, we secure the perfect workspace for your business. We handle everything from site selection to lease negotiation, ensuring you get the best terms in prime business districts.",
      features: ["Furnished & Bare-shell Options", "CBD & Secondary Markets", "Flexible Lease Terms"],
      image: serviceOffice,
      color: "bg-blue-500",
      lightColor: "bg-blue-50",
      textColor: "text-blue-600",
      align: "right"
    },
    {
      icon: Building2,
      title: "IT & Corporate Parks",
      tagline: "Infrastructure for the digital age",
      desc: "Premium commercial campuses designed for tech giants. Featuring state-of-the-art infrastructure, robust connectivity, sustainable design, and employee-centric amenities that help you attract top talent.",
      features: ["Grade A Specifications", "24/7 Operational Capability", "SEZ & Non-SEZ Options"],
      image: serviceItPark,
      color: "bg-indigo-500",
      lightColor: "bg-indigo-50",
      textColor: "text-indigo-600",
      align: "left"
    },
    {
      icon: ShoppingBag,
      title: "Retail & Showrooms",
      tagline: "High-visibility retail destinations",
      desc: "Position your brand where it matters. We analyze footfall patterns, demographic data, and catchment areas to find retail spaces that maximize visibility and drive sales for your business.",
      features: ["High Street Locations", "Mall Leasing", "Franchise Expansion"],
      image: serviceRetail,
      color: "bg-rose-500",
      lightColor: "bg-rose-50",
      textColor: "text-rose-600",
      align: "right"
    },
    {
      icon: Factory,
      title: "Warehousing & Industrial",
      tagline: "Logistics backbone for growth",
      desc: "Strategic industrial solutions in key corridors like Pithampur and Dewas Naka. We connect you with modern warehousing facilities optimized for supply chain efficiency and manufacturing excellence.",
      features: ["Built-to-Suit Warehouses", "Industrial Land Acquisition", "Compliance & Zoning"],
      image: serviceWarehouse,
      color: "bg-amber-500",
      lightColor: "bg-amber-50",
      textColor: "text-amber-600",
      align: "left"
    },
    {
      icon: HardHat,
      title: "Build-to-Suit",
      tagline: "Tailored to your blueprint",
      desc: "When off-the-shelf doesn't fit, we build it for you. Partnering with top developers to create custom commercial assets that align perfectly with your operational workflows and brand identity.",
      features: ["Custom Architecture", "Project Management", "Cost Efficiency"],
      image: serviceConstruction,
      color: "bg-orange-500",
      lightColor: "bg-orange-50",
      textColor: "text-orange-600",
      align: "right"
    },
    {
      icon: BarChart3,
      title: "Advisory & Consulting",
      tagline: "Data-backed investment moves",
      desc: "Navigate the market with confidence. Our research team provides deep insights, valuation services, and feasibility studies to help investors and occupiers make informed, profitable real estate decisions.",
      features: ["Market Intelligence", "Portfolio Strategy", "Transaction Management"],
      image: serviceConsulting,
      color: "bg-emerald-500",
      lightColor: "bg-emerald-50",
      textColor: "text-emerald-600",
      align: "left"
    }
  ];

  const processSteps = [
    { 
      icon: Users,
      title: "Consultation", 
      desc: "Deep dive into your business needs, budget, and growth plans." 
    },
    { 
      icon: Search, // Use Search icon here (imported from lucide-react in navbar but need to import here if not already present, assume standard icon names)
      title: "Market Scan", 
      desc: "Our team scours the market for on and off-market opportunities." 
    },
    { 
      icon: CheckCircle2, 
      title: "Shortlisting", 
      desc: "Curating the best options that strictly match your criteria." 
    },
    { 
      icon: Zap, 
      title: "Negotiation", 
      desc: "Leveraging market data to get you the most favorable terms." 
    },
    { 
      icon: Trophy, 
      title: "Closure", 
      desc: "Seamless documentation, legal checks, and handover." 
    }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main className="flex-1 pt-20">
        
        {/* Modern Hero Section */}
        <section className="bg-[#0f172a] text-white py-32 rounded-b-[4rem] relative overflow-hidden">
          {/* Abstract Background Elements */}
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 opacity-60" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 opacity-60" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <div className="inline-flex items-center px-6 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-primary font-bold text-sm tracking-widest uppercase animate-in fade-in slide-in-from-bottom-4 duration-700">
                <Globe className="w-4 h-4 mr-2" />
                Comprehensive Real Estate Solutions
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
                Elevating Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
                  Business Ambitions.
                </span>
              </h1>
              
              <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                We deliver more than just square footage. We provide strategic real estate solutions that drive efficiency, culture, and growth.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
                <Button size="lg" className="h-14 px-10 rounded-full bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-[0_0_40px_-10px_rgba(0,113,45,0.6)]">
                  Start Your Search
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-10 rounded-full border-white/20 hover:bg-white/10 text-white font-bold text-lg backdrop-blur-sm">
                  Download Brochure
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto px-4 md:px-6 space-y-32">
            {services.map((service, i) => (
              <div key={i} className={`flex flex-col ${service.align === 'left' ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 md:gap-24 group`}>
                
                {/* Text Content */}
                <div className="flex-1 space-y-8">
                  <div className={`w-20 h-20 rounded-3xl ${service.lightColor} flex items-center justify-center ${service.textColor} shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                    <service.icon className="w-10 h-10" />
                  </div>
                  
                  <div className="space-y-4">
                    <h2 className="text-4xl font-bold text-gray-900 leading-tight">{service.title}</h2>
                    <p className={`text-xl font-semibold ${service.textColor} tracking-wide`}>{service.tagline}</p>
                    <p className="text-gray-600 text-lg leading-relaxed">{service.desc}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <CheckCircle2 className={`w-5 h-5 ${service.textColor}`} />
                        <span className="font-medium text-gray-700">{feat}</span>
                      </div>
                    ))}
                  </div>

                  <Button variant="link" className={`p-0 h-auto text-lg font-bold ${service.textColor} hover:opacity-80`}>
                    Learn more about {service.title} <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>

                {/* Image Card */}
                <div className="flex-1 w-full">
                  <div className="relative rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/3] transform transition-all duration-700 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] group-hover:-translate-y-2">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    
                    {/* Floating Badge */}
                    <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <p className="font-bold text-gray-900">Explore Listings</p>
                      <p className="text-xs text-gray-500">100+ Properties Available</p>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section className="py-32 bg-gray-900 text-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Engagement Model</h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                A streamlined, transparent process designed to get you from requirement to keys in hand efficiently.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {processSteps.map((step, i) => (
                <div key={i} className="relative group">
                  <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] hover:bg-white/10 transition-all duration-300 h-full">
                    <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                      {step.icon ? <step.icon className="w-7 h-7" /> : <CheckCircle2 className="w-7 h-7" />}
                    </div>
                    <div className="text-5xl font-bold text-white/5 absolute top-4 right-6 pointer-events-none">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">
                      {step.desc}
                    </p>
                  </div>
                  {/* Connector Line (Desktop) */}
                  {i < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[1px] bg-white/20 z-0" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-20 text-center">
              <Button size="lg" className="h-16 px-12 rounded-full bg-white text-gray-900 hover:bg-gray-100 font-bold text-lg shadow-2xl transition-all hover:scale-105">
                Schedule a Consultation
              </Button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
