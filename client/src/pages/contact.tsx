import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";
import heroImage from "@/assets/images/hero-new.jpg";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-green-100 selection:text-[#009e4d]">
      <Navbar />
      <main className="flex-1 pt-20">
        
        {/* Header */}
        <section className="bg-gray-900 text-white py-24 rounded-b-[4rem] relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
             <span className="text-[#009e4d] font-bold tracking-wider text-sm uppercase mb-4 block">Get In Touch</span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">Let's Talk Business</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
               Ready to find your perfect space? Our experts are here to guide you every step of the way.
            </p>
          </div>
        </section>

        <section className="py-24 bg-white relative">
           <div className="container mx-auto px-4 md:px-6">
              <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
                 
                 {/* Contact Info Side */}
                 <div className="space-y-12">
                    <div className="space-y-6">
                       <h2 className="text-4xl font-heading font-bold text-gray-900">
                          Visit Our Office
                       </h2>
                       <p className="text-gray-500 text-lg leading-relaxed">
                          We'd love to host you for a coffee and discuss your real estate needs in person.
                       </p>
                       
                       <div className="flex items-start gap-6 p-6 rounded-[2rem] bg-gray-50 border border-gray-100 hover:border-[#009e4d] transition-colors duration-300 group">
                          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#009e4d] shadow-sm shrink-0 group-hover:bg-[#009e4d] group-hover:text-white transition-colors">
                             <MapPin className="w-7 h-7" />
                          </div>
                          <div>
                             <h3 className="font-bold text-xl text-gray-900 mb-2">Headquarters</h3>
                             <p className="text-lg text-gray-600 font-medium leading-relaxed">
                                365, Alok Nagar,<br/>
                                Indore, Madhya Pradesh – 452016
                             </p>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-6">
                       <h2 className="text-4xl font-heading font-bold text-gray-900">
                          Quick Connect
                       </h2>
                       <div className="grid sm:grid-cols-2 gap-6">
                          <div className="flex items-center gap-4 p-6 rounded-[2rem] bg-gray-50 border border-gray-100 hover:border-[#009e4d] transition-colors duration-300 group">
                             <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#009e4d] shrink-0 group-hover:bg-[#009e4d] group-hover:text-white transition-colors">
                                <Phone className="w-6 h-6" />
                             </div>
                             <div>
                                <p className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">Call Us</p>
                                <p className="text-lg text-gray-900 font-bold">+91 98765 43210</p>
                             </div>
                          </div>
                          
                          <div className="flex items-center gap-4 p-6 rounded-[2rem] bg-gray-50 border border-gray-100 hover:border-[#009e4d] transition-colors duration-300 group">
                             <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#009e4d] shrink-0 group-hover:bg-[#009e4d] group-hover:text-white transition-colors">
                                <Clock className="w-6 h-6" />
                             </div>
                             <div>
                                <p className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">Hours</p>
                                <p className="text-lg text-gray-900 font-bold">Mon - Sat: 10AM - 7PM</p>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Contact Form Side */}
                 <div className="bg-white rounded-[3rem] shadow-2xl shadow-gray-200/50 p-8 md:p-12 border border-gray-100 relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-[#009e4d]/5 rounded-bl-[3rem] -z-0" />
                     
                     <div className="relative z-10 space-y-8">
                        <div>
                           <h2 className="text-3xl font-heading font-bold text-gray-900 mb-2">Send Message</h2>
                           <p className="text-gray-500">Fill out the form below and we'll get back to you within 24 hours.</p>
                        </div>

                        <form className="space-y-6">
                           <div className="grid md:grid-cols-2 gap-6">
                              <div className="space-y-2">
                                 <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                                 <input type="text" className="w-full h-14 px-6 rounded-2xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#009e4d] focus:ring-4 focus:ring-[#009e4d]/10 transition-all" placeholder="John Doe" />
                              </div>
                              <div className="space-y-2">
                                 <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                                 <input type="tel" className="w-full h-14 px-6 rounded-2xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#009e4d] focus:ring-4 focus:ring-[#009e4d]/10 transition-all" placeholder="+91 98..." />
                              </div>
                           </div>
                           
                           <div className="space-y-2">
                              <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                              <input type="email" className="w-full h-14 px-6 rounded-2xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#009e4d] focus:ring-4 focus:ring-[#009e4d]/10 transition-all" placeholder="john@company.com" />
                           </div>

                           <div className="space-y-2">
                              <label className="text-sm font-bold text-gray-700 ml-1">Requirement Details</label>
                              <textarea className="w-full h-32 p-6 rounded-2xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#009e4d] focus:ring-4 focus:ring-[#009e4d]/10 transition-all resize-none" placeholder="I am looking for an office space in Vijay Nagar for 20 people..." />
                           </div>

                           <Button size="lg" className="w-full h-14 rounded-full bg-[#009e4d] hover:bg-[#008a43] text-white font-bold text-lg shadow-lg shadow-green-200 transition-all">
                              Send Enquiry <Send className="ml-2 w-5 h-5" />
                           </Button>
                        </form>
                     </div>
                 </div>

              </div>
           </div>

           {/* Map Section */}
           <div className="mt-24 h-[500px] w-full relative grayscale hover:grayscale-0 transition-all duration-700">
               <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.467389028052!2d75.89736561506894!3d22.748123285091763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd0e66c91a5d%3A0x705296068694000!2sAlok%20Nagar%2C%20Indore%2C%20Madhya%20Pradesh%20452016!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{border:0}} 
                  allowFullScreen={true} 
                  loading="lazy"
                  className="w-full h-full"
               ></iframe>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}