import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Play, ArrowRight, Check, MapPin, Users, Wifi, Coffee, Printer, Lock, Calendar } from "lucide-react";
import heroImage from "@/assets/images/hero-coworking.jpg";
import meetingRoom from "@/assets/images/meeting-room.jpg";
import hotDesk from "@/assets/images/hot-desk.jpg";
import dedicatedDesk from "@/assets/images/dedicated-desk.jpg";
import privateOffice from "@/assets/images/private-office.jpg";
import loungeArea from "@/assets/images/lounge-area.jpg";
import avatar1 from "@/assets/images/avatar-1.jpg";
import avatar2 from "@/assets/images/avatar-2.jpg";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-gray-50">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 animate-in slide-in-from-left-4 duration-700">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-primary text-xs font-bold tracking-wide uppercase">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"/>
                  Coworking Community
                </div>
                
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground leading-[1.1] tracking-tight">
                  Connect,<br/>
                  Collaborate,<br/>
                  <span className="text-primary">Grow Together</span>
                </h1>
                
                <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
                  Brixspace creates the ideal environment for professionals to thrive. 
                  Join a community of innovators and creators.
                </p>
                
                <div className="flex items-center gap-4 pt-4">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 rounded-full shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all">
                    Book Tour
                  </Button>
                  
                  <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-14 h-14 rounded-full bg-white border border-gray-100 shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform text-primary">
                      <Play className="w-5 h-5 fill-current ml-1" />
                    </div>
                    <span className="font-bold text-foreground group-hover:text-primary transition-colors">
                      Watch Video
                    </span>
                  </div>
                </div>
              </div>

              {/* Hero Image Composition */}
              <div className="relative animate-in slide-in-from-right-4 duration-1000 delay-200">
                 {/* Main Image Masked */}
                 <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-gray-200 aspect-[4/3] rotate-2 hover:rotate-0 transition-all duration-700 ease-out">
                    <img 
                      src={heroImage} 
                      alt="Coworking Space" 
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Floating Overlay Card */}
                    <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl flex items-center gap-4 max-w-xs animate-in fade-in zoom-in duration-500 delay-1000">
                       <div className="flex -space-x-3">
                         <Avatar className="border-2 border-white w-10 h-10"><AvatarImage src={avatar1} /></Avatar>
                         <Avatar className="border-2 border-white w-10 h-10"><AvatarImage src={avatar2} /></Avatar>
                         <div className="w-10 h-10 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-600">+100</div>
                       </div>
                       <div className="text-sm">
                          <p className="font-bold text-foreground">100+ People</p>
                          <p className="text-muted-foreground text-xs">Joined Daily</p>
                       </div>
                    </div>
                 </div>
                 
                 {/* Decorative background circle */}
                 <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-green-50 to-transparent rounded-full blur-3xl opacity-60" />
              </div>
            </div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="py-16 border-b border-gray-100 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100">
              {[
                { label: "Satisfied Customers", value: "90%" },
                { label: "Active Coworking", value: "320+" },
                { label: "Workspaces Lights", value: "15+" },
                { label: "Happy Community", value: "680%" } // Copied from screenshot, presumably 680+
              ].map((stat, i) => (
                <div key={i} className="p-4">
                  <h3 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-2">{stat.value}</h3>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              
              {/* Image Grid */}
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-4 pt-12">
                    <div className="bg-gray-100 rounded-3xl overflow-hidden aspect-[3/4]">
                       <img src={loungeArea} alt="Lounge" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"/>
                    </div>
                 </div>
                 <div className="space-y-4">
                    <div className="bg-primary p-6 rounded-3xl flex items-center justify-center aspect-square text-white">
                       <div className="text-center">
                          <Users className="w-12 h-12 mx-auto mb-4 opacity-80" />
                          <span className="font-bold text-xl block">Community First</span>
                       </div>
                    </div>
                    <div className="bg-gray-100 rounded-3xl overflow-hidden aspect-[3/4]">
                       <img src={meetingRoom} alt="Meeting" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"/>
                    </div>
                 </div>
              </div>

              {/* Content */}
              <div className="space-y-8">
                 <span className="text-primary font-bold tracking-wider text-sm uppercase">About Us</span>
                 <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight">
                    At Brixspace, we build great things through connections.
                 </h2>
                 <p className="text-lg text-muted-foreground leading-relaxed">
                    We believe that the best work happens when people come together. 
                    Our spaces are designed to foster creativity, collaboration, and growth 
                    for freelancers, startups, and established businesses alike.
                 </p>
                 <ul className="space-y-4">
                    {["Flexible membership options", "High-speed internet & amenities", "Vibrant community events"].map((item, i) => (
                       <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                          <div className="w-6 h-6 rounded-full bg-green-100 text-primary flex items-center justify-center shrink-0">
                             <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          {item}
                       </li>
                    ))}
                 </ul>
                 <Button className="bg-primary text-white rounded-full px-8 h-12 font-bold shadow-lg shadow-primary/20">
                    See More
                 </Button>
              </div>
            </div>
          </div>
        </section>

        {/* WORKSPACE OPTIONS */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
               <div className="max-w-xl">
                  <span className="text-primary font-bold tracking-wider text-sm uppercase mb-2 block">Space Options</span>
                  <h2 className="text-4xl font-heading font-bold text-foreground">
                     Brixspace has the ideal spot for you, solo or with a team.
                  </h2>
               </div>
               <Button variant="outline" className="rounded-full px-6 border-2 font-bold hover:bg-primary hover:text-white hover:border-primary transition-all">
                  See All
               </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               {[
                  { title: "Hot Desks", price: "$29/day", image: hotDesk, desc: "Flexible seating in open area" },
                  { title: "Dedicated Desk", price: "$350/mo", image: dedicatedDesk, desc: "Your own fixed desk with storage" },
                  { title: "Private Office", price: "$850/mo", image: privateOffice, desc: "Enclosed office for your team" }
               ].map((item, i) => (
                  <Card key={i} className="group overflow-hidden border-none shadow-lg rounded-3xl bg-white hover:shadow-2xl transition-all duration-300">
                     <div className="relative h-64 overflow-hidden">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold text-foreground">
                           Available Now
                        </div>
                     </div>
                     <div className="p-8">
                        <div className="flex justify-between items-start mb-4">
                           <h3 className="text-2xl font-heading font-bold text-foreground">{item.title}</h3>
                        </div>
                        <p className="text-muted-foreground mb-6 h-12">{item.desc}</p>
                        
                        <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                           <span className="text-xl font-bold text-primary">{item.price}</span>
                           <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 shadow-lg shadow-primary/20">
                              Book Now
                           </Button>
                        </div>
                     </div>
                  </Card>
               ))}
            </div>
          </div>
        </section>

        {/* ATMOSPHERE SECTION - Full Width with Parallax feel */}
        <section className="py-24 bg-white overflow-hidden">
           <div className="container mx-auto px-4 md:px-6 mb-12 text-center max-w-3xl">
              <span className="text-primary font-bold tracking-wider text-sm uppercase mb-3 block">Our Vibes</span>
              <h2 className="text-4xl font-heading font-bold text-foreground">
                 Every corner of Brixspace energizes and inspires you.
              </h2>
           </div>
           
           <div className="flex gap-4 overflow-hidden hover:overflow-x-auto pb-4 snap-x">
               {/* Just a horizontal scroll strip of images to match the screenshot vibe */}
               <div className="min-w-[300px] md:min-w-[400px] h-[300px] rounded-2xl overflow-hidden relative group ml-4 md:ml-20">
                  <img src={avatar2} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                     <span className="text-white font-bold">Cozy Lounge Areas</span>
                  </div>
               </div>
               <div className="min-w-[300px] md:min-w-[500px] h-[300px] rounded-2xl overflow-hidden relative group">
                  <img src={heroImage} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
               </div>
               <div className="min-w-[300px] md:min-w-[400px] h-[300px] rounded-2xl overflow-hidden relative group">
                  <img src={meetingRoom} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
               </div>
               <div className="min-w-[300px] md:min-w-[400px] h-[300px] rounded-2xl overflow-hidden relative group mr-4 md:mr-20">
                  <img src={loungeArea} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
               </div>
           </div>
        </section>

        {/* LOCATIONS SECTION - Dark Theme */}
        <section className="py-24 bg-[#1A1D21] text-white relative overflow-hidden">
           <div className="container mx-auto px-4 md:px-6 relative z-10">
              <div className="grid lg:grid-cols-2 gap-16">
                 <div>
                    <span className="text-gray-400 font-bold tracking-wider text-sm uppercase mb-4 block">Our Locations</span>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold mb-12 leading-tight">
                       Your Next Great Idea Starts at the Right Location
                    </h2>

                    <div className="space-y-6">
                       {[
                          { name: "The Pulse - Downtown City Core", active: true },
                          { name: "The Calm - Eastside Retreat", active: false },
                          { name: "The Spark - West End Creative Zone", active: false },
                          { name: "The Flow - West End Riverside", active: false },
                          { name: "The Code - Northside Tech Valley", active: false }
                       ].map((loc, i) => (
                          <div 
                             key={i} 
                             className={`group flex items-center justify-between p-6 rounded-2xl cursor-pointer transition-all duration-300 ${loc.active ? 'bg-white/10 border border-white/10' : 'hover:bg-white/5 border border-transparent'}`}
                          >
                             <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${loc.active ? 'bg-orange-500 text-white' : 'bg-gray-800 text-gray-400 group-hover:text-white'}`}>
                                   <MapPin className="w-5 h-5" />
                                </div>
                                <h3 className={`font-heading font-bold text-lg ${loc.active ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>{loc.name}</h3>
                             </div>
                             {loc.active && <ArrowRight className="w-5 h-5 text-orange-500" />}
                          </div>
                       ))}
                    </div>
                 </div>

                 <div className="relative h-[600px] rounded-[2rem] overflow-hidden hidden lg:block">
                    <img src={privateOffice} alt="Location Preview" className="w-full h-full object-cover opacity-80" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D21] via-transparent to-transparent" />
                 </div>
              </div>
           </div>
        </section>

        {/* COMMUNITY/VISION SECTION */}
        <section className="py-24 bg-white">
           <div className="container mx-auto px-4 md:px-6 text-center mb-16">
               <span className="text-primary font-bold tracking-wider text-sm uppercase mb-3 block">Why Choose Us</span>
               <h2 className="text-4xl font-heading font-bold text-foreground">
                  Where Visionaries Come to Work, Together.
               </h2>
           </div>

           <div className="container mx-auto px-4 md:px-6">
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                     { icon: Wifi, title: "Super Fast Internet", image: hotDesk },
                     { icon: Calendar, title: "Flexible Membership", image: dedicatedDesk },
                     { icon: Users, title: "Vibrant Community", image: meetingRoom },
                     { icon: Coffee, title: "Premium Coffee & Tea", image: loungeArea },
                     { icon: Lock, title: "Secure Access 24/7", image: privateOffice },
                     { icon: Printer, title: "Business Class Printing", image: heroImage },
                  ].map((benefit, i) => (
                     <div key={i} className="relative group overflow-hidden rounded-3xl h-64">
                        <img src={benefit.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-300" />
                        
                        <div className="absolute inset-0 p-8 flex flex-col justify-between items-start">
                           <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white">
                              <benefit.icon className="w-6 h-6" />
                           </div>
                           <div className="bg-white p-4 rounded-xl w-full flex justify-between items-center transform translate-y-2 group-hover:translate-y-0 transition-transform">
                              <span className="font-bold text-foreground">{benefit.title}</span>
                              <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center text-primary">
                                 <Check className="w-4 h-4" />
                              </div>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
           </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-24 bg-gray-50">
           <div className="container mx-auto px-4 md:px-6">
              <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-2xl text-center relative overflow-hidden">
                 <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight">
                       Ready to Work Where You Belong?
                    </h2>
                    <p className="text-lg text-muted-foreground">
                       Join thousands of creators and entrepreneurs who have found their productive home at Brixspace.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                       <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-10 rounded-full shadow-xl shadow-primary/20">
                          Get Started Today
                       </Button>
                       <Button size="lg" variant="outline" className="h-14 px-10 rounded-full font-bold border-2">
                          Schedule a Tour
                       </Button>
                    </div>
                 </div>
                 
                 {/* Decorative background blobs */}
                 <div className="absolute top-0 left-0 w-64 h-64 bg-green-50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                 <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
              </div>
           </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
