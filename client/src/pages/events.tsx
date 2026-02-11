import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, Users, ArrowRight, Video } from "lucide-react";
import eventNetworking from "@/assets/images/event-networking.jpg";

export default function Events() {
  const events = [
     {
        date: "15",
        month: "APR",
        title: "Commercial Real Estate Investment Summit 2026",
        time: "10:00 AM - 4:00 PM",
        location: "Brilliant Convention Centre, Indore",
        type: "Summit",
        image: eventNetworking
     },
     {
        date: "22",
        month: "MAY",
        title: "Startup Workspace Workshop: Scaling Your Office",
        time: "2:00 PM - 5:00 PM",
        location: "Officespaceindore HQ",
        type: "Workshop",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80"
     },
     {
        date: "10",
        month: "JUN",
        title: "Legal Nuances in Property Buying",
        time: "11:00 AM - 1:00 PM",
        location: "Webinar (Online)",
        type: "Webinar",
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80"
     }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-purple-100 selection:text-purple-900">
      <Navbar />
      <main className="flex-1 pt-20">
        
        {/* Header */}
        <section className="bg-gray-900 text-white py-24 rounded-b-[4rem] relative overflow-hidden">
           <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-blue-900/90 mix-blend-multiply" />
              <img src={eventNetworking} className="w-full h-full object-cover opacity-30" alt="Networking" />
           </div>
           
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
             <span className="text-purple-300 font-bold tracking-wider text-sm uppercase mb-4 block">Community & Knowledge</span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">Events & Workshops</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Connecting the business community through knowledge sharing, networking, and growth opportunities.
            </p>
          </div>
        </section>

        {/* Events List */}
        <section className="py-24 bg-white">
           <div className="container mx-auto px-4 md:px-6">
              <div className="space-y-12">
                 {events.map((event, i) => (
                    <div key={i} className="group bg-white border border-gray-100 rounded-[2.5rem] p-6 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 flex flex-col md:flex-row gap-8 items-center relative overflow-hidden">
                       
                       {/* Date Badge (Mobile) */}
                       <div className="md:hidden absolute top-6 right-6 bg-purple-100 text-purple-700 px-4 py-2 rounded-xl font-bold text-center">
                          <span className="block text-xl">{event.date}</span>
                          <span className="text-xs">{event.month}</span>
                       </div>

                       {/* Image */}
                       <div className="w-full md:w-1/3 h-64 rounded-[2rem] overflow-hidden relative">
                          <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider text-gray-800">
                             {event.type}
                          </div>
                       </div>

                       {/* Content */}
                       <div className="flex-1 space-y-4 md:pr-8">
                          <div className="flex items-start justify-between">
                             <div className="hidden md:block bg-purple-50 text-purple-700 px-6 py-3 rounded-2xl font-bold text-center min-w-[90px]">
                                <span className="block text-3xl">{event.date}</span>
                                <span className="text-sm tracking-wider">{event.month}</span>
                             </div>
                             <div className="flex-1 md:pl-8">
                                <h3 className="text-2xl md:text-3xl font-heading font-bold text-gray-900 mb-4 group-hover:text-purple-700 transition-colors">
                                   {event.title}
                                </h3>
                                <div className="flex flex-wrap gap-4 text-gray-500 font-medium">
                                   <div className="flex items-center gap-2">
                                      <Clock className="w-4 h-4 text-purple-500" />
                                      {event.time}
                                   </div>
                                   <div className="flex items-center gap-2">
                                      <MapPin className="w-4 h-4 text-purple-500" />
                                      {event.location}
                                   </div>
                                </div>
                             </div>
                          </div>
                          
                          <div className="md:pl-[120px] pt-4">
                             <Button className="rounded-full bg-gray-900 text-white hover:bg-purple-600 font-bold px-8 h-12 transition-colors">
                                Register Now <ArrowRight className="ml-2 w-4 h-4" />
                             </Button>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>

              {/* Newsletter */}
              <div className="mt-24 bg-gray-50 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                 <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold">Never Miss an Update</h2>
                    <p className="text-gray-500 text-lg">
                       Subscribe to our newsletter to get the latest market insights and event invitations delivered to your inbox.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                       <input 
                          type="email" 
                          placeholder="Enter your email" 
                          className="flex-1 h-14 px-6 rounded-full border border-gray-200 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all"
                       />
                       <Button className="h-14 px-8 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold">
                          Subscribe
                       </Button>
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