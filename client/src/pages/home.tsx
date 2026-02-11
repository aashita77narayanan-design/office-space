import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Play, ArrowRight, Check, MapPin, Users, Wifi, Coffee, Printer, Lock, Calendar, Plus, Diamond, Star, Lightbulb, Target, Wallet, Quote } from "lucide-react";
import heroImage from "@/assets/images/hero-new.jpg";
import cardCollab from "@/assets/images/card-collab.jpg";
import meetingRoom from "@/assets/images/meeting-room.jpg";
import hotDesk from "@/assets/images/hot-desk.jpg";
import dedicatedDesk from "@/assets/images/dedicated-desk.jpg";
import privateOffice from "@/assets/images/private-office.jpg";
import loungeArea from "@/assets/images/lounge-area.jpg";
import aboutMeeting from "@/assets/images/about-meeting.jpg";
import aboutStanding from "@/assets/images/about-standing.jpg";
import locationGroup from "@/assets/images/location-group.jpg";
import locationDesk from "@/assets/images/location-desk.jpg";
import choose1 from "@/assets/images/choose-1.jpg";
import choose2 from "@/assets/images/choose-2.jpg";
import choose3 from "@/assets/images/choose-3.jpg";
import choose4 from "@/assets/images/choose-4.jpg";
import choose5 from "@/assets/images/choose-5.jpg";
import choose6 from "@/assets/images/choose-6.jpg";
import gallery1 from "@/assets/images/gallery-1.jpg";
import gallery2 from "@/assets/images/gallery-2.jpg";
import gallery3 from "@/assets/images/gallery-3.jpg";
import gallery4 from "@/assets/images/gallery-4.jpg";
import gallery5 from "@/assets/images/gallery-5.jpg";
import testimonialVideo from "@/assets/images/testimonial-video.jpg";
import avatarDaniel from "@/assets/images/avatar-daniel.jpg";
import avatarLina from "@/assets/images/avatar-lina.jpg";
import avatar1 from "@/assets/images/avatar-1.jpg";
import avatar2 from "@/assets/images/avatar-2.jpg";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navbar />
      
      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-28 pb-12 lg:pt-32 lg:pb-16 px-4 md:px-6">
          <div className="container mx-auto relative">
            
            {/* Main Hero Container with specialized border radius */}
            <div className="relative w-full rounded-[2.5rem] lg:rounded-br-[8rem] overflow-hidden bg-gray-900 min-h-[600px] lg:h-[750px] flex items-center">
              
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={heroImage} 
                  alt="Woman working at desk" 
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
              </div>

              {/* Content Grid */}
              <div className="relative z-10 grid lg:grid-cols-2 w-full h-full p-8 md:p-16 lg:p-20 items-center">
                
                {/* Left Side: Text Content */}
                <div className="space-y-8 max-w-2xl animate-in slide-in-from-left-4 duration-700">
                  <span className="text-gray-300 font-medium tracking-wide">
                    Growth-Sparking Community
                  </span>
                  
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-[1.1] tracking-tight">
                    Connect,<br/>
                    Collaborate,<br/>
                    Grow Together
                  </h1>
                  
                  <p className="text-lg text-gray-300 max-w-md leading-relaxed">
                    More than desks and Wi-Fi—our space unites innovators and freelancers to collaborate and grow.
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <Button size="lg" className="bg-[#009e4d] hover:bg-[#008a43] text-white font-bold h-14 px-8 rounded-full transition-all border-none">
                      Book now
                    </Button>
                    <Button size="lg" variant="outline" className="bg-[#1c1f24] hover:bg-[#2a2e35] text-white border-none h-14 px-8 rounded-full font-bold transition-all">
                      Read more
                    </Button>
                  </div>
                </div>

                {/* Right Side: Play Button & Floating Card */}
                <div className="relative h-full flex flex-col justify-center lg:items-end">
                  
                  {/* Play Button - Centered mostly */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 lg:translate-x-0 lg:left-auto lg:right-1/3">
                    <button className="w-20 h-20 rounded-full bg-[#ff5722] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group">
                      <Play className="w-8 h-8 text-white fill-white ml-1 group-hover:scale-110 transition-transform" />
                    </button>
                  </div>

                </div>
              </div>
              
              {/* Floating White Card */}
            </div>

            {/* The White Card Component */}
            <div className="hidden lg:block absolute bottom-0 right-0 z-20 w-[420px] bg-white rounded-[2.5rem] p-4 shadow-xl translate-y-12 mr-4 lg:mr-0 animate-in slide-in-from-right-8 duration-1000 delay-300">
                <div className="relative rounded-2xl overflow-hidden mb-4 h-48">
                    <img src={cardCollab} className="w-full h-full object-cover" alt="Collaboration" />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
                        <div className="w-5 h-5 rounded-full bg-[#009e4d] flex items-center justify-center">
                            <Plus className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs font-bold text-foreground">Collaborate and grow</span>
                    </div>
                </div>
                
                <div className="flex items-center justify-between px-2 pb-2">
                    <div className="flex -space-x-3">
                         <Avatar className="border-2 border-white w-10 h-10"><AvatarImage src={avatar1} /></Avatar>
                         <Avatar className="border-2 border-white w-10 h-10"><AvatarImage src={avatar2} /></Avatar>
                         <div className="w-10 h-10 rounded-full bg-[#009e4d] border-2 border-white flex items-center justify-center text-white">
                            <Plus className="w-4 h-4" />
                         </div>
                    </div>
                    <div className="text-right">
                        <span className="block font-bold text-xl text-foreground">100+</span>
                        <span className="text-xs text-muted-foreground font-medium">People Join</span>
                    </div>
                </div>
            </div>

            {/* Mobile Version of the Card */}
            <div className="lg:hidden mt-4 w-full bg-white rounded-[2rem] p-4 shadow-xl">
                 <div className="relative rounded-2xl overflow-hidden mb-4 h-48">
                    <img src={cardCollab} className="w-full h-full object-cover" alt="Collaboration" />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
                        <div className="w-5 h-5 rounded-full bg-[#009e4d] flex items-center justify-center">
                            <Plus className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs font-bold text-foreground">Collaborate and grow</span>
                    </div>
                </div>
                 <div className="flex items-center justify-between px-2">
                    <div className="flex -space-x-3">
                         <Avatar className="border-2 border-white w-10 h-10"><AvatarImage src={avatar1} /></Avatar>
                         <Avatar className="border-2 border-white w-10 h-10"><AvatarImage src={avatar2} /></Avatar>
                         <div className="w-10 h-10 rounded-full bg-[#009e4d] border-2 border-white flex items-center justify-center text-white">
                            <Plus className="w-4 h-4" />
                         </div>
                    </div>
                    <div className="text-right">
                        <span className="block font-bold text-xl text-foreground">100+</span>
                        <span className="text-xs text-muted-foreground font-medium">People Join</span>
                    </div>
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
                { label: "Happy Community", value: "680%" }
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
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              
              {/* Image Grid Composition */}
              <div className="flex gap-4 sm:gap-6 items-start">
                 {/* Left Image (Meeting Room) */}
                 <div className="w-1/2 pt-16 relative">
                    <div className="rounded-[2rem] overflow-hidden aspect-[4/5] shadow-lg relative group">
                       <img src={aboutMeeting} alt="Meeting" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
                       
                       {/* Floating Badge Top Right */}
                       <div className="absolute top-4 right-4 bg-[#009e4d] w-12 h-12 rounded-xl flex items-center justify-center shadow-lg text-white animate-in zoom-in duration-500 delay-300">
                          <Users className="w-6 h-6" />
                       </div>
                    </div>
                    <div className="absolute -top-4 left-0 text-xs font-bold text-gray-500 bg-white px-2 py-1 rounded shadow-sm opacity-0">Community-Driven</div>
                 </div>

                 {/* Right Image (Standing Group) */}
                 <div className="w-1/2 relative">
                    <div className="rounded-[2rem] overflow-hidden aspect-[3/5] shadow-lg relative group">
                       <img src={aboutStanding} alt="Lounge" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
                       
                       {/* Floating Badge Bottom Left */}
                       <div className="absolute bottom-4 left-4 bg-[#009e4d] w-12 h-12 rounded-xl flex items-center justify-center shadow-lg text-white animate-in zoom-in duration-500 delay-500">
                          <Users className="w-6 h-6" />
                       </div>
                    </div>
                 </div>
              </div>

              {/* Content */}
              <div className="space-y-8 pl-0 lg:pl-8">
                 <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-200 text-sm font-bold text-gray-600 bg-transparent">
                    About us
                 </div>
                 
                 <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-[1.1] tracking-tight">
                    At Brixspace, we build great things through connections.
                 </h2>
                 
                 <p className="text-lg text-gray-500 leading-relaxed max-w-lg">
                    We're not just about desks and Wi-Fi—we're about people. Every "brick" in Brixspace is a person, a story, a big dream.
                 </p>
                 
                 <div className="flex items-center gap-6 pt-2">
                    <Button size="lg" className="bg-[#009e4d] hover:bg-[#008a43] text-white font-bold h-14 px-8 rounded-full shadow-lg shadow-primary/20 transition-all border-none">
                       Get Started
                    </Button>
                    
                    <button className="w-14 h-14 rounded-full bg-[#1c4d2e] hover:bg-[#153a22] flex items-center justify-center shadow-lg transition-transform hover:scale-110 group border-none">
                       <Play className="w-5 h-5 text-white fill-white ml-1" />
                    </button>
                 </div>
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
        <section className="py-24 bg-[#0a0a0a] text-white relative overflow-hidden font-sans">
           <div className="container mx-auto px-4 md:px-6 relative z-10">
              
              {/* Section Header */}
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
                 <div className="max-w-3xl">
                    <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-700 text-sm font-bold text-gray-300 mb-6">
                       Our Location
                    </div>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold leading-tight">
                       Your Next Great Idea Starts at<br/>the Right Location
                    </h2>
                 </div>
                 <p className="text-gray-400 max-w-xs text-sm leading-relaxed mb-2">
                    Brixspace connects coffee shops, transport hubs, and communities.
                 </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-16 items-start">
                 {/* Left Column: Location List */}
                 <div className="space-y-8">
                    {[
                       { id: "01", name: "The Pulse - Downtown City Core", desc: "Perfect for startups, consultants, and deal-makers." },
                       { id: "02", name: "The Calm - Eastside Retreat", desc: "Best for freelancers, writers, and remote workers." },
                       { id: "03", name: "The Spark - West End Creative Zone", desc: "Expect murals, playlists, and community vibes." },
                       { id: "04", name: "The Flow - West End Riverside Offices", desc: "Balance productivity and peace in one space." },
                       { id: "05", name: "The Code - Northside Tech Valley", desc: "Made for devs, SaaS founders, and digital nomads." }
                    ].map((loc, i) => (
                       <div key={i} className="group flex items-center justify-between py-2 cursor-pointer border-b border-transparent hover:border-gray-800 transition-all">
                          <div className="flex items-start gap-6">
                             <span className="text-3xl font-heading font-bold text-[#009e4d] opacity-80 group-hover:opacity-100 transition-opacity">{loc.id}</span>
                             <div>
                                <h3 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-[#009e4d] transition-colors">{loc.name}</h3>
                                <p className="text-sm text-gray-500">{loc.desc}</p>
                             </div>
                          </div>
                          <div className="w-10 h-10 rounded-full bg-[#ff914d] flex items-center justify-center shrink-0 opacity-80 group-hover:opacity-100 hover:scale-110 transition-all">
                             <ArrowRight className="w-5 h-5 text-black rotate-45" />
                          </div>
                       </div>
                    ))}
                 </div>

                 {/* Right Column: Image Grid Composition */}
                 <div className="relative h-[600px] grid grid-cols-2 gap-4">
                    {/* Tall Left Image */}
                    <div className="relative h-full rounded-[2rem] overflow-hidden group">
                       <img src={locationGroup} alt="Community" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                       <div className="absolute bottom-4 left-4 bg-transparent flex items-center gap-2">
                           <span className="text-xs font-bold text-white drop-shadow-md">Community-Driven</span>
                           <div className="w-8 h-8 bg-[#009e4d] rounded-lg flex items-center justify-center">
                              <Users className="w-4 h-4 text-white" />
                           </div>
                       </div>
                    </div>

                    {/* Right Column Stacked Images */}
                    <div className="flex flex-col gap-4 h-full">
                       {/* Top Right Image */}
                       <div className="relative h-1/2 rounded-[2rem] overflow-hidden group">
                          <img src={aboutMeeting} alt="Meeting" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                          <div className="absolute top-4 left-4 flex items-center gap-2">
                              <div className="w-8 h-8 bg-[#009e4d] rounded-lg flex items-center justify-center">
                                 <Users className="w-4 h-4 text-white" />
                              </div>
                              <span className="text-xs font-bold text-white drop-shadow-md">Community-Driven</span>
                          </div>
                       </div>
                       
                       {/* Bottom Right Image */}
                       <div className="relative h-1/2 rounded-[2rem] overflow-hidden group">
                          <img src={locationDesk} alt="Working" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* COMMUNITY/VISION SECTION */}
        <section className="py-24 bg-white">
           <div className="container mx-auto px-4 md:px-6 mb-16">
               <div className="flex flex-col lg:flex-row justify-between items-end gap-8">
                   <div className="max-w-2xl text-left">
                       <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-200 text-sm font-bold text-gray-600 bg-transparent mb-6">
                           Why choose us
                       </div>
                       <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight">
                           Where Visionaries Come to<br/>Work, Together.
                       </h2>
                   </div>
                   <p className="text-gray-500 max-w-sm text-sm leading-relaxed mb-2 text-right lg:text-left">
                       Here's why entrepreneurs, freelancers, and remote teams choose us as their growth hub:
                   </p>
               </div>
           </div>

           <div className="container mx-auto px-4 md:px-6">
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                     { icon: Diamond, title: "Built for Real Productivity", image: choose1 },
                     { icon: Star, title: "Flexible Plans for Every Stage", image: choose2 },
                     { icon: Lightbulb, title: "Vibrant Collaborative Culture", image: choose3 },
                     { icon: MapPin, title: "Locations That Work for You", image: choose4 },
                     { icon: Target, title: "Amenities That Go Beyond", image: choose5 },
                     { icon: Wallet, title: "Memberships That Evolve", image: choose6 },
                  ].map((benefit, i) => (
                     <div key={i} className="group relative h-80 rounded-[2rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500">
                        {/* Background Image */}
                        <img 
                           src={benefit.image} 
                           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                           alt={benefit.title}
                        />
                        
                        {/* Floating Content Card */}
                        <div className="absolute bottom-6 left-6 right-6 bg-white rounded-2xl p-6 flex flex-col items-center justify-center gap-3 shadow-lg transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-300">
                           <div className="w-10 h-10 rounded-lg bg-[#009e4d] flex items-center justify-center text-white">
                              <benefit.icon className="w-5 h-5" />
                           </div>
                           <span className="font-heading font-bold text-foreground text-center text-sm md:text-base">
                              {benefit.title}
                           </span>
                        </div>
                     </div>
                  ))}
               </div>
           </div>
        </section>

        {/* GALLERY SECTION */}
        <section className="py-24 bg-white overflow-hidden">
           <div className="container mx-auto px-4 md:px-6 mb-12 text-center">
              <h2 className="text-4xl font-heading font-bold text-foreground">
                 Take a look at our vibrant and dynamic workspaces.
              </h2>
           </div>
           
           <div className="w-full px-4">
               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {[gallery1, gallery2, gallery3, gallery4, gallery5].map((img, i) => (
                      <div key={i} className="h-[320px] rounded-[2rem] overflow-hidden group relative">
                          <img 
                            src={img} 
                            alt={`Workspace Gallery ${i+1}`} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                          />
                          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                      </div>
                  ))}
               </div>
           </div>
        </section>

        {/* TESTIMONIALS SECTION (NEW) */}
        <section className="py-24 bg-white">
           <div className="container mx-auto px-4 md:px-6">
               {/* Header */}
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
                   <div className="max-w-3xl">
                       <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-200 text-sm font-bold text-gray-600 bg-transparent mb-6">
                           Testimonials
                       </div>
                       <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight">
                           Every corner of Brixspace energizes<br/>and inspires you.
                       </h2>
                   </div>
                   <Button size="lg" className="bg-[#009e4d] hover:bg-[#008a43] text-white font-bold h-12 px-8 rounded-full shadow-lg shadow-primary/20 transition-all border-none">
                       See more
                   </Button>
               </div>

               {/* Grid */}
               <div className="grid lg:grid-cols-3 gap-8">
                   {/* Large Video Card */}
                   <div className="relative rounded-[2.5rem] overflow-hidden min-h-[400px] group shadow-xl">
                       <img src={testimonialVideo} alt="Community" className="w-full h-full object-cover" />
                       <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                       
                       <div className="absolute top-8 left-8">
                            <button className="w-16 h-16 rounded-full bg-[#ff5722] flex items-center justify-center shadow-xl hover:scale-110 transition-transform group border-4 border-white/20">
                                <Play className="w-6 h-6 text-white fill-white ml-1" />
                            </button>
                       </div>
                       
                       <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                           <span className="text-white font-bold text-lg drop-shadow-md">Community-Driven</span>
                           <div className="w-12 h-12 bg-[#009e4d] rounded-xl flex items-center justify-center shadow-lg text-white">
                              <Users className="w-6 h-6" />
                           </div>
                       </div>
                   </div>

                   {/* Testimonial 1 */}
                   <div className="bg-gray-50 rounded-[2.5rem] p-8 flex flex-col justify-between relative group hover:shadow-lg transition-shadow">
                       <div>
                           <div className="flex gap-1 mb-6">
                               {[1,2,3,4,5].map(star => (
                                   <Star key={star} className="w-5 h-5 fill-[#ff914d] text-[#ff914d]" />
                               ))}
                           </div>
                           <p className="text-gray-500 text-lg leading-relaxed mb-8">
                               I found more than a workspace—I found a community. It feels like a second home for my team.
                           </p>
                       </div>
                       
                       <div className="flex items-center gap-4 relative z-10">
                           <Avatar className="w-12 h-12">
                               <AvatarImage src={avatarDaniel} />
                               <AvatarFallback>DR</AvatarFallback>
                           </Avatar>
                           <div>
                               <h4 className="font-bold text-foreground">Daniel R.</h4>
                               <p className="text-sm text-gray-500">Marketing Consultant</p>
                           </div>
                       </div>
                       
                       <Quote className="absolute bottom-8 right-8 w-16 h-16 text-gray-200 fill-gray-200 rotate-180 z-0" />
                   </div>

                   {/* Testimonial 2 */}
                   <div className="bg-gray-50 rounded-[2.5rem] p-8 flex flex-col justify-between relative group hover:shadow-lg transition-shadow">
                       <div>
                           <div className="flex gap-1 mb-6">
                               {[1,2,3,4,5].map(star => (
                                   <Star key={star} className="w-5 h-5 fill-[#ff914d] text-[#ff914d]" />
                               ))}
                           </div>
                           <p className="text-gray-500 text-lg leading-relaxed mb-8">
                               As a freelancer, I need flexibility. Brixspace gives me that, with great coffee and even better vibes
                           </p>
                       </div>
                       
                       <div className="flex items-center gap-4 relative z-10">
                           <Avatar className="w-12 h-12">
                               <AvatarImage src={avatarLina} />
                               <AvatarFallback>LK</AvatarFallback>
                           </Avatar>
                           <div>
                               <h4 className="font-bold text-foreground">Lina K.</h4>
                               <p className="text-sm text-gray-500">UX Designer</p>
                           </div>
                       </div>

                       <Quote className="absolute bottom-8 right-8 w-16 h-16 text-gray-200 fill-gray-200 rotate-180 z-0" />
                   </div>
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