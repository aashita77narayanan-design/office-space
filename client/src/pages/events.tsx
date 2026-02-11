import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Calendar, MapPin, Clock } from "lucide-react";

export default function Events() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navbar />
      <main className="flex-1 pt-24">
        {/* Header */}
        <section className="bg-gray-900 text-white py-20 rounded-b-[3rem] relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
             <span className="text-[#009e4d] font-bold tracking-wider text-sm uppercase mb-4 block">Community</span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Events & Workshops</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Connecting the business community through knowledge and networking.
            </p>
          </div>
        </section>

        <section className="py-24 bg-white">
           <div className="container mx-auto px-4 md:px-6 text-center">
              <div className="max-w-2xl mx-auto border-2 border-dashed border-gray-200 rounded-[2rem] p-12">
                 <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-6" />
                 <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">Upcoming Events</h2>
                 <p className="text-gray-500">
                    We are currently planning our next series of property investment workshops and networking meetups in Indore. Check back soon!
                 </p>
              </div>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}