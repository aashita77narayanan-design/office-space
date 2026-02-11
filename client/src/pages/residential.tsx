import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Home, Check, Star, Shield, TrendingUp, Sparkles, 
  ArrowRight, Key, MapPin, Phone, Search 
} from "lucide-react";
import sastaFamily from "@/assets/images/sasta-family.jpg";
import sastaExterior from "@/assets/images/sasta-exterior.jpg";
import sastaInterior from "@/assets/images/sasta-interior.jpg";

export default function Residential() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 selection:bg-teal-100 selection:text-teal-900">
      <Navbar />
      <main className="flex-1 pt-20">
        
        {/* Modern Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src={sastaFamily} 
              alt="Family in new home" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent" />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
            <div className="max-w-3xl animate-in slide-in-from-bottom-10 duration-1000">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/20 backdrop-blur-md border border-teal-500/30 text-teal-200 font-semibold uppercase tracking-wider text-xs mb-6">
                <Home className="w-4 h-4" />
                <span>The Residential Wing</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] mb-8 tracking-tight">
                Your Dream Home, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300">
                  Finally Affordable.
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-200 mb-10 leading-relaxed font-light max-w-2xl">
                Introducing <span className="font-semibold text-white">Sastamakan.com</span> — making home ownership transparent, accessible, and budget-friendly for everyone in Indore.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-16 px-10 bg-teal-500 hover:bg-teal-600 text-white rounded-full font-bold text-lg shadow-[0_10px_40px_-10px_rgba(20,184,166,0.5)] transition-all hover:scale-105">
                  Explore Properties
                </Button>
                <Button size="lg" variant="outline" className="h-16 px-10 border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm rounded-full font-bold text-lg hover:border-white/40 transition-all">
                  Contact Sales <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Floating Stats */}
          <div className="absolute bottom-0 left-0 w-full bg-white/5 backdrop-blur-lg border-t border-white/10 py-8 hidden md:block">
            <div className="container mx-auto px-4 md:px-6">
              <div className="grid grid-cols-4 gap-8">
                {[
                  { label: "Families Housed", value: "2,500+" },
                  { label: "Active Listings", value: "150+" },
                  { label: "Price Range", value: "₹15L - ₹85L" },
                  { label: "Locations", value: "Across Indore" },
                ].map((stat, i) => (
                  <div key={i} className="border-l border-white/20 pl-8 first:border-0">
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-teal-200 text-sm uppercase tracking-wider font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Introduction / About Section */}
        <section className="py-24 md:py-32 bg-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
              <div className="order-2 lg:order-1 relative">
                <div className="absolute -inset-4 bg-teal-50 rounded-[3rem] -z-10 rotate-3" />
                <img 
                  src={sastaInterior} 
                  alt="Modern Interior" 
                  className="rounded-[2.5rem] shadow-2xl w-full object-cover h-[600px]"
                />
                <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[2rem] shadow-xl max-w-xs animate-in slide-in-from-right-8 duration-1000 delay-300 hidden md:block">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                      <Shield className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">RERA Approved</div>
                      <div className="text-sm text-slate-500">100% Legal Clarity</div>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Every property we list goes through a rigorous 25-point legal checklist.
                  </p>
                </div>
              </div>

              <div className="order-1 lg:order-2 space-y-8">
                <div>
                  <h2 className="text-sm font-bold text-teal-600 uppercase tracking-widest mb-3">Our Mission</h2>
                  <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                    Expertise Beyond Commercial Real Estate
                  </h3>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    While Yogesh Vaishnav is known for commercial landmarks, <span className="font-bold text-slate-900">Sastamakan.com</span> was born from a simple belief: finding a quality home shouldn't be complicated, risky, or overpriced.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    { title: "Transparency First", desc: "No hidden charges, no surprise clauses. Just honest dealing." },
                    { title: "Budget Friendly", desc: "Curated properties that offer the best value for your hard-earned money." },
                    { title: "End-to-End Support", desc: "From loan assistance to registration, we're with you at every step." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 group">
                      <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300">
                        <Check className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-slate-900 mb-1">{item.title}</h4>
                        <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="link" className="text-teal-600 font-bold text-lg p-0 hover:text-teal-700">
                  Read our founding story <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards Section */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Why Choose Sastamakan?</h2>
              <p className="text-xl text-slate-600">
                We're redefining the affordable housing market with premium service standards usually reserved for luxury real estate.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  icon: Search, 
                  title: "Curated Listings", 
                  desc: "We don't just list everything. We verify and list only properties that meet our strict quality and legal standards.",
                  color: "bg-blue-500" 
                },
                { 
                  icon: TrendingUp, 
                  title: "High Growth Areas", 
                  desc: "Focusing on developing corridors of Indore where property appreciation is projected to be highest.",
                  color: "bg-teal-500" 
                },
                { 
                  icon: Key, 
                  title: "Ready to Move", 
                  desc: "A wide selection of ready-to-move-in flats and row houses so you can stop renting and start owning.",
                  color: "bg-indigo-500" 
                }
              ].map((card, i) => (
                <div key={i} className="bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 border border-slate-100">
                  <div className={`w-16 h-16 ${card.color} rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg group-hover:scale-110 transition-transform`}>
                    <card.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{card.title}</h3>
                  <p className="text-slate-600 text-lg leading-relaxed mb-8">
                    {card.desc}
                  </p>
                  <a href="#" className="inline-flex items-center font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
                    Learn more <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Visual Showcase / CTA */}
        <section className="py-24 bg-slate-900 relative overflow-hidden">
          {/* Decorative Blooms */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="bg-white/5 border border-white/10 rounded-[3rem] p-8 md:p-12 backdrop-blur-sm overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                  <h2 className="text-4xl md:text-5xl font-bold text-white">
                    Start Your Search Today
                  </h2>
                  <p className="text-xl text-slate-300 leading-relaxed">
                    Browse through our exclusive collection of verified properties. From compact 1BHKs to spacious row houses, find a home that fits your budget and lifestyle.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button className="h-14 px-8 bg-white text-slate-900 hover:bg-slate-100 rounded-full font-bold text-lg">
                      Visit Sastamakan.com
                    </Button>
                    <Button variant="outline" className="h-14 px-8 border-white/30 text-white hover:bg-white/10 rounded-full font-bold text-lg">
                      <Phone className="mr-2 w-5 h-5" /> Schedule Visit
                    </Button>
                  </div>
                </div>
                
                <div className="relative h-[400px] rounded-[2rem] overflow-hidden group">
                  <img 
                    src={sastaExterior} 
                    alt="Property Exterior" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex flex-col justify-end p-8">
                    <div className="text-white">
                      <div className="flex items-center gap-2 mb-2 text-teal-300 font-bold uppercase text-xs tracking-wider">
                        <Star className="w-4 h-4 fill-teal-300" /> Featured Project
                      </div>
                      <div className="text-2xl font-bold">Skyline Residency</div>
                      <div className="text-slate-300">Super Corridor, Indore</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}