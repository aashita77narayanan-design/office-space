import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Users, Target, Network, CheckCircle2, Award, Clock, ArrowRight, ShieldCheck, Gem, TrendingUp } from "lucide-react";
import aboutHero from "@/assets/images/about-office.jpg";
import aboutTeam from "@/assets/images/about-team.jpg";
import aboutCEO from "@/assets/images/about-ceo.jpg";
import aboutPartnership from "@/assets/images/about-partnership.jpg";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <main className="flex-1 pt-20">
        
        {/* Cinematic Hero Section */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden">
           <div className="absolute inset-0 z-0">
              <img 
                src={aboutHero} 
                alt="Modern Corporate Office" 
                className="w-full h-full object-cover object-center animate-in fade-in duration-1000" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900/20 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
           </div>
           
           <div className="container mx-auto px-4 md:px-6 relative z-10 pt-10">
              <div className="max-w-4xl space-y-8 animate-in slide-in-from-bottom-8 duration-1000">
                 <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-emerald-500/30 bg-emerald-900/30 backdrop-blur-md text-emerald-300 text-sm font-bold tracking-wider uppercase shadow-lg shadow-emerald-900/20">
                    <Award className="w-4 h-4 text-emerald-400" />
                    <span>Excellence Since 2004</span>
                 </div>
                 
                 <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight">
                    Shaping the Future of <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300">
                      Workspaces in Indore.
                    </span>
                 </h1>
                 
                 <p className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-2xl font-light">
                    We are more than real estate advisors. We are strategic partners in your business growth, crafting environments where ambition meets opportunity.
                 </p>

                 <div className="flex flex-wrap gap-4 pt-4">
                    <Button size="lg" className="h-16 px-10 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold text-lg shadow-[0_10px_40px_-10px_rgba(5,150,105,0.5)] transition-all hover:scale-105">
                       Our Journey
                    </Button>
                    <Button size="lg" variant="outline" className="h-16 px-10 border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm rounded-full font-bold text-lg hover:border-white/40">
                       Meet The Team
                    </Button>
                 </div>
              </div>
           </div>

           {/* Hero Stats */}
           <div className="absolute bottom-0 right-0 w-full lg:w-auto bg-white/5 backdrop-blur-xl border-t lg:border-l lg:border-t border-white/10 py-8 px-12 lg:rounded-tl-[3rem]">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:gap-12 gap-8">
                 {[
                    { val: "20+", label: "Years of Trust" },
                    { val: "7k+", label: "Deals Closed" },
                    { val: "10M+", label: "Sq. Ft. Leased" },
                    { val: "500+", label: "Happy Brands" },
                 ].map((stat, i) => (
                    <div key={i} className="text-center lg:text-left">
                       <div className="text-3xl font-bold text-white mb-1">{stat.val}</div>
                       <div className="text-emerald-300 text-xs uppercase tracking-widest font-bold">{stat.label}</div>
                    </div>
                 ))}
              </div>
           </div>
        </section>

        {/* Founder & Vision Section */}
        <section className="py-24 md:py-32 bg-white relative overflow-hidden">
           {/* Abstract shapes */}
           <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-emerald-50 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 opacity-60" />
           <div className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 opacity-60" />
           
           <div className="container mx-auto px-4 md:px-6 relative z-10">
              <div className="grid lg:grid-cols-2 gap-20 items-center">
                 
                 {/* Image Composition */}
                 <div className="relative group perspective-1000">
                    <div className="absolute -inset-6 bg-gradient-to-tr from-emerald-100 to-teal-50 rounded-[3rem] -z-10 rotate-3 group-hover:rotate-6 transition-transform duration-700" />
                    <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[650px] transform group-hover:scale-[1.02] transition-transform duration-700">
                       <img src={aboutCEO} alt="Founder Portrait" className="w-full h-full object-cover object-top" />
                       
                       {/* Overlay Gradient */}
                       <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                       
                       {/* Quote Card */}
                       <div className="absolute bottom-10 left-8 right-8 text-white p-6 backdrop-blur-md bg-white/10 rounded-2xl border border-white/20">
                          <p className="font-serif italic text-xl md:text-2xl mb-4 text-emerald-50 leading-relaxed">
                             "Real estate isn't just about brick and mortar. It's about understanding the heartbeat of a business and finding the space where it can truly thrive."
                          </p>
                          <div>
                             <p className="font-bold text-lg tracking-wide">Yogesh Vaishnav</p>
                             <p className="text-emerald-300 text-sm font-medium uppercase tracking-wider">Founder & Managing Director</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Editorial Content */}
                 <div className="space-y-10">
                    <div>
                       <div className="flex items-center gap-3 mb-6">
                          <span className="h-px w-12 bg-emerald-500"></span>
                          <span className="text-emerald-600 font-bold tracking-widest text-sm uppercase">The Visionary</span>
                       </div>
                       <h2 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
                          Building Foundations <br/> for <span className="text-emerald-600 italic font-serif">Success.</span>
                       </h2>
                    </div>
                    
                    <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                       <p>
                          Founded by Yogesh Vaishnav, <span className="font-bold text-slate-900">Officespaceindore</span> has evolved from a boutique agency into Madhya Pradesh's most trusted commercial real estate advisory.
                       </p>
                       <p>
                          With over two decades of deep market immersion, Yogesh saw a gap in the market: businesses didn't just need agents; they needed <span className="font-semibold text-emerald-700">partners</span>. They needed someone who understood floor plates, zoning laws, and infrastructure just as well as they understood ROI, scalability, and corporate culture.
                       </p>
                       <p>
                          Today, we stand at the intersection of local expertise and global standards, helping startups find their first garage and multinationals secure their next campus.
                       </p>
                    </div>

                    <div className="flex items-center gap-8 pt-4">
                       <div className="flex -space-x-4">
                          {[1,2,3,4].map((i) => (
                             <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                                <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Team" className="w-full h-full object-cover" />
                             </div>
                          ))}
                          <div className="w-12 h-12 rounded-full border-2 border-white bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">
                             +15
                          </div>
                       </div>
                       <p className="font-medium text-slate-500">
                          Backed by a team of <br/> specialized experts.
                       </p>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Why Choose Us - Modern Cards */}
        <section className="py-24 bg-slate-50 relative">
           <div className="container mx-auto px-4 md:px-6">
              <div className="text-center max-w-3xl mx-auto mb-20">
                 <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">The OfficeSpace Advantage</h2>
                 <p className="text-xl text-slate-500">
                    We combine data-driven market intelligence with a personalized human touch to deliver exceptional real estate outcomes.
                 </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                 {[
                    { 
                      icon: Target, 
                      title: "Strategic Precision", 
                      desc: "We don't just show properties. We analyze your workforce trends, expansion plans, and operational needs to find the perfect fit.",
                      color: "text-blue-600",
                      bg: "bg-blue-50"
                    },
                    { 
                      icon: Network, 
                      title: "Deep Network", 
                      desc: "Exclusive access to off-market inventory through decades of strong relationships with leading builders and corporate park owners.",
                      color: "text-emerald-600",
                      bg: "bg-emerald-50"
                    },
                    { 
                      icon: ShieldCheck, 
                      title: "Total Integrity", 
                      desc: "Transparency is our currency. We commit to honest, professional transactions with zero hidden clauses or surprises.",
                      color: "text-purple-600",
                      bg: "bg-purple-50"
                    }
                 ].map((card, i) => (
                    <div key={i} className="bg-white rounded-[2.5rem] p-10 shadow-sm hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 border border-slate-100">
                       <div className={`w-16 h-16 rounded-2xl ${card.bg} flex items-center justify-center ${card.color} mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                          <card.icon className="w-8 h-8 stroke-[1.5]" />
                       </div>
                       <h3 className="text-2xl font-bold text-slate-900 mb-4">{card.title}</h3>
                       <p className="text-slate-500 leading-relaxed text-lg group-hover:text-slate-600 transition-colors">
                          {card.desc}
                       </p>
                    </div>
                 ))}
              </div>
           </div>
        </section>

        {/* Team & Culture Section */}
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
           
           <div className="container mx-auto px-4 md:px-6 relative z-10">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                 <div className="space-y-8 order-2 lg:order-1">
                    <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                       Powered by People, <br/> Driven by Passion.
                    </h2>
                    <p className="text-xl text-slate-400 leading-relaxed">
                       Our team is a collective of market analysts, legal experts, and negotiation specialists. We believe that real estate is a people business first.
                    </p>
                    <div className="space-y-6 pt-4">
                       {[
                          { title: "Client Centricity", desc: "Your goals are our only KPI." },
                          { title: "Market Mastery", desc: "We know every square foot of Indore." },
                          { title: "Long-term Relationships", desc: "We support you long after the deal is signed." }
                       ].map((item, i) => (
                          <div key={i} className="flex gap-6 items-start">
                             <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-1">
                                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                             </div>
                             <div>
                                <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                                <p className="text-slate-400">{item.desc}</p>
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>

                 <div className="order-1 lg:order-2">
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-4 translate-y-8">
                          <div className="rounded-[2rem] overflow-hidden h-[300px] shadow-2xl transform hover:scale-105 transition-transform duration-500">
                             <img src={aboutTeam} alt="Our Team" className="w-full h-full object-cover" />
                          </div>
                          <div className="bg-emerald-600 rounded-[2rem] p-8 text-center shadow-2xl">
                             <Gem className="w-12 h-12 text-emerald-200 mx-auto mb-4" />
                             <div className="text-3xl font-bold text-white">#1</div>
                             <div className="text-emerald-100 text-sm font-bold uppercase tracking-wider">Agency in Indore</div>
                          </div>
                       </div>
                       <div className="space-y-4">
                          <div className="bg-slate-800 rounded-[2rem] p-8 text-center border border-white/10 shadow-2xl">
                             <TrendingUp className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                             <div className="text-3xl font-bold text-white">98%</div>
                             <div className="text-slate-400 text-sm font-bold uppercase tracking-wider">Retention Rate</div>
                          </div>
                          <div className="rounded-[2rem] overflow-hidden h-[300px] shadow-2xl transform hover:scale-105 transition-transform duration-500">
                             <img src={aboutPartnership} alt="Partnership" className="w-full h-full object-cover" />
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