import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Home as HomeIcon, Check } from "lucide-react";
import residentialBuilding from "@/assets/images/residential-building.jpg";

export default function Residential() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navbar />
      <main className="flex-1 pt-24">
        {/* Header */}
        <section className="bg-blue-900 text-white py-20 rounded-b-[3rem] relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
             <span className="text-blue-300 font-bold tracking-wider text-sm uppercase mb-4 block">Residential Venture</span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Sastamakan.com</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Affordable Housing Solutions & Value-Driven Investments
            </p>
          </div>
        </section>

        <section className="py-24 bg-white">
           <div className="container mx-auto px-4 md:px-6">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                 <div className="space-y-8">
                    <h2 className="text-4xl font-heading font-bold text-gray-900">
                       Expertise Beyond Commercial
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                       To serve residential buyers, Yogesh Vaishnav also leads <span className="font-bold text-blue-600">Sastamakan.com</span> — a platform focused on affordable housing. This dual expertise ensures a complete property ecosystem for our clients.
                    </p>
                    
                    <div className="bg-blue-50 p-8 rounded-[2rem] space-y-4">
                       <h3 className="font-bold text-xl text-blue-900 mb-4">We Help Buyers Find:</h3>
                       <ul className="space-y-3">
                          {[
                             "Budget-friendly homes",
                             "Residential flats",
                             "Affordable housing projects",
                             "Value-driven investments"
                          ].map((item, i) => (
                             <li key={i} className="flex items-center gap-3">
                                <Check className="w-5 h-5 text-blue-600" />
                                <span className="text-gray-700 font-medium">{item}</span>
                             </li>
                          ))}
                       </ul>
                    </div>

                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 h-12 shadow-lg shadow-blue-200">
                       Visit Sastamakan.com
                    </Button>
                 </div>

                 <div className="relative">
                    <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px]">
                       <img src={residentialBuilding} alt="Residential Building" className="w-full h-full object-cover" />
                    </div>
                    {/* Floating Card */}
                    <div className="absolute top-8 -left-8 bg-white p-6 rounded-2xl shadow-xl animate-in slide-in-from-left-4 duration-700 hidden md:block">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                             <HomeIcon className="w-6 h-6" />
                          </div>
                          <div>
                             <p className="font-bold text-gray-900">Dream Homes</p>
                             <p className="text-xs text-gray-500">Within Budget</p>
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