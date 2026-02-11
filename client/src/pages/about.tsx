import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Building, Target, Network, CheckCircle } from "lucide-react";
import aboutMeeting from "@/assets/images/about-meeting.jpg";
import locationGroup from "@/assets/images/location-group.jpg";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navbar />
      <main className="flex-1 pt-24">
        {/* Header */}
        <section className="bg-gray-900 text-white py-20 rounded-b-[3rem] relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
            <span className="text-[#009e4d] font-bold tracking-wider text-sm uppercase mb-4 block">Who We Are</span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">About Officespaceindore</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              A professional commercial real estate advisory firm delivering result-oriented, client-focused solutions since 2004.
            </p>
          </div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80')] bg-cover opacity-20" />
        </section>

        {/* Founder & Vision */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <img src={aboutMeeting} alt="Team Meeting" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-[2rem] shadow-xl max-w-xs hidden md:block">
                  <p className="font-heading font-bold text-lg text-gray-900 mb-2">"We help businesses secure the right property, at the right location, at the right price."</p>
                  <p className="text-[#009e4d] font-bold">– Yogesh Vaishnav</p>
                </div>
              </div>
              
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">
                  Driven by Experience & Integrity
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Founded by Yogesh Vaishnav, Officespaceindore has grown into a trusted name in Madhya Pradesh's commercial real estate sector. With over 20 years of proven expertise, we operate with a client-first approach, focusing on long-term value and transparency.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6 pt-4">
                  {[
                    "20+ Years Experience",
                    "7,000+ Properties Handled",
                    "Client-First Approach",
                    "Transparent Transactions"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-[#009e4d]">
                        <CheckCircle className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-gray-800">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Experience */}
        <section className="py-24 bg-gray-50">
           <div className="container mx-auto px-4 md:px-6">
             <div className="text-center max-w-3xl mx-auto mb-16">
               <span className="text-[#009e4d] font-bold uppercase tracking-wider text-sm mb-2 block">Our Expertise</span>
               <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">Decades of Market Mastery</h2>
               <p className="text-gray-600 mt-4">
                 We don't just find space; we analyze your workforce size, expansion plans, operational needs, and budget to find the perfect fit.
               </p>
             </div>

             <div className="grid md:grid-cols-3 gap-8">
               {[
                 { icon: Building, title: "Asset Classes", desc: "Expertise across Office Buildings, IT Parks, High-street Retail, and Industrial assets." },
                 { icon: Target, title: "Strategic Planning", desc: "We analyze workforce trends and operational needs before recommending any property." },
                 { icon: Network, title: "Network Advantage", desc: "Strong relationships with leading builders, corporate park owners, and institutional landlords." }
               ].map((card, i) => (
                 <Card key={i} className="p-8 border-none shadow-lg rounded-[2rem] hover:-translate-y-2 transition-transform duration-300">
                   <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-[#009e4d] mb-6">
                     <card.icon className="w-7 h-7" />
                   </div>
                   <h3 className="text-xl font-heading font-bold mb-3">{card.title}</h3>
                   <p className="text-gray-500 leading-relaxed">{card.desc}</p>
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