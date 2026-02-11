import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import heroImage from "@/assets/images/hero-new.jpg";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navbar />
      <main className="flex-1 pt-24">
        {/* Header */}
        <section className="bg-gray-900 text-white py-20 rounded-b-[3rem] relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
             <span className="text-[#009e4d] font-bold tracking-wider text-sm uppercase mb-4 block">Get In Touch</span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Let's find the right space for your business.
            </p>
          </div>
        </section>

        <section className="py-24 bg-white">
           <div className="container mx-auto px-4 md:px-6">
              <div className="grid lg:grid-cols-2 gap-16">
                 {/* Contact Info */}
                 <div className="space-y-10">
                    <div className="space-y-6">
                       <h2 className="text-3xl font-heading font-bold text-gray-900">
                          Office Address
                       </h2>
                       <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#009e4d] shrink-0">
                             <MapPin className="w-6 h-6" />
                          </div>
                          <div>
                             <p className="text-xl text-gray-700 font-medium">
                                365, Alok Nagar,<br/>
                                Indore, Madhya Pradesh – 452016
                             </p>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-6">
                       <h2 className="text-3xl font-heading font-bold text-gray-900">
                          Contact Info
                       </h2>
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#009e4d] shrink-0">
                             <Phone className="w-6 h-6" />
                          </div>
                          <div>
                             <p className="text-lg text-gray-700">Call us today to discuss your requirement</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#009e4d] shrink-0">
                             <Clock className="w-6 h-6" />
                          </div>
                          <div>
                             <p className="text-lg text-gray-700">Consultation: Available by appointment</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Map Placeholder or Image */}
                 <div className="bg-gray-100 rounded-[2.5rem] overflow-hidden min-h-[400px] relative">
                     <img src={heroImage} className="w-full h-full object-cover grayscale opacity-50" alt="Indore Map Placeholder" />
                     <div className="absolute inset-0 flex items-center justify-center">
                        <Button className="bg-[#009e4d] hover:bg-[#008a43] text-white rounded-full px-8 h-12 shadow-lg">
                           View on Google Maps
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