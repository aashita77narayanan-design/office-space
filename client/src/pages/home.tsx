import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
   Play,
   ArrowRight,
   Check,
   MapPin,
   Users,
   Wifi,
   Coffee,
   Printer,
   Lock,
   Calendar,
   Plus,
   Diamond,
   Star,
   Lightbulb,
   Target,
   Wallet,
   Quote,
   Building,
   Briefcase,
   ShoppingBag,
} from "lucide-react";
import { useEffect, useRef } from "react";
import heroImage from "@/assets/images/hero-new.jpg";
import cardCollab from "@/assets/images/card-collab.jpg";
import aboutMeeting from "@/assets/images/about-meeting.jpg";
import aboutStanding from "@/assets/images/about-standing.jpg";
import locationGroup from "@/assets/images/location-group.jpg";
import locationDesk from "@/assets/images/location-desk.jpg";
import serviceRetail from "@/assets/images/service-retail.jpg";
import serviceItPark from "@/assets/images/service-itpark.jpg";
import serviceWarehouse from "@/assets/images/service-warehouse.jpg";
import testimonialVideo from "@/assets/images/testimonial-video.jpg";
import avatarDaniel from "@/assets/images/avatar-daniel.jpg";
import avatarLina from "@/assets/images/avatar-lina.jpg";
import avatar1 from "@/assets/images/avatar-1.jpg";
import avatar2 from "@/assets/images/avatar-2.jpg";
import gallery1 from "@/assets/images/gallery-1.jpg";
import gallery2 from "@/assets/images/gallery-2.jpg";
import gallery3 from "@/assets/images/gallery-3.jpg";
import gallery4 from "@/assets/images/gallery-4.jpg";
import gallery5 from "@/assets/images/gallery-5.jpg";
import { Link } from "wouter";

export default function Home() {
   const scrollRef = useRef<HTMLDivElement>(null);
   const testimonialScrollRef = useRef<HTMLDivElement>(null);

   // Auto-scroll logic for Gallery
   useEffect(() => {
      const scrollContainer = scrollRef.current;
      if (!scrollContainer) return;

      const step = 1; // Speed of scroll
      const intervalId = setInterval(() => {
         if (
            scrollContainer.scrollLeft + scrollContainer.clientWidth >=
            scrollContainer.scrollWidth
         ) {
            scrollContainer.scrollLeft = 0; // Reset to start for loop effect
         } else {
            scrollContainer.scrollLeft += step;
         }
      }, 20); // 20ms interval for smooth motion

      return () => clearInterval(intervalId);
   }, []);

   // Auto-scroll logic for Testimonials (Smooth Continuous)
   useEffect(() => {
      const container = testimonialScrollRef.current;
      if (!container) return;

      const step = 1; // Speed of scroll
      const interval = setInterval(() => {
         if (container.scrollLeft + container.clientWidth >= container.scrollWidth) {
             container.scrollLeft = 0; // Reset to start
         } else {
             container.scrollLeft += step;
         }
      }, 20); // 20ms interval for smooth continuous flow

      return () => clearInterval(interval);
   }, []);

   const testimonials = [
      {
         type: 'video',
         img: testimonialVideo,
         label: 'Client Success',
      },
      {
         type: 'text',
         text: "Officespaceindore helped us find the perfect IT park space that matches our global standards. Their market insight is unmatched.",
         author: "Rahul M.",
         role: "Tech Startup Founder",
         avatar: avatarDaniel,
         initials: "RM"
      },
      {
         type: 'text',
         text: "Professional, transparent, and quick. They understood our retail expansion needs perfectly. Highly recommended.",
         author: "Priya J.",
         role: "Retail Brand Manager",
         avatar: avatarLina,
         initials: "PJ"
      },
      {
         type: 'text',
         text: "The best commercial real estate team in Indore. Found our warehouse in record time with excellent terms.",
         author: "Vikram S.",
         role: "Logistics Head",
         avatar: avatar1,
         initials: "VS"
      },
      {
         type: 'text',
         text: "Transparency and trust are their core values. Highly impressed with their service and dedication.",
         author: "Anjali K.",
         role: "Corporate Director",
         avatar: avatar2,
         initials: "AK"
      },
      {
         type: 'text',
         text: "They helped us negotiate a great deal for our new startup office. Highly recommended for startups.",
         author: "Sameer T.",
         role: "Founder",
         avatar: avatarDaniel, 
         initials: "ST"
      },
      // Added more testimonials as requested
      {
         type: 'text',
         text: "Finding a compliant industrial shed was a challenge until we met the team. Smooth process from day one.",
         author: "Narendra P.",
         role: "Manufacturing Unit Head",
         avatar: avatar1,
         initials: "NP"
      },
      {
         type: 'text',
         text: "Excellent portfolio of properties. We got exactly what we were looking for in Vijay Nagar.",
         author: "Meera R.",
         role: "Boutique Owner",
         avatar: avatarLina,
         initials: "MR"
      },
      {
         type: 'text',
         text: "Their legal due diligence saved us from a potential bad investment. True professionals.",
         author: "Rajesh G.",
         role: "Real Estate Investor",
         avatar: avatar2,
         initials: "RG"
      },
       {
         type: 'text',
         text: "We scaled our operations to 3 new locations in Indore, all handled seamlessly by Officespaceindore.",
         author: "Karthik B.",
         role: "Operations Manager",
         avatar: avatarDaniel,
         initials: "KB"
      }
   ];

   return (
      <div className="min-h-screen flex flex-col font-sans bg-white">
         <Navbar />

         <main className="flex-1">
            {/* HERO SECTION */}
            <section className="relative pt-18 pb-12 lg:pt-22 lg:pb-16 px-4 md:px-6">
               <div className="container mx-auto relative">
                  {/* Main Hero Container with specialized border radius */}
                  <div className="relative w-full rounded-[2.5rem] lg:rounded-br-[8rem] overflow-hidden bg-gray-900 min-h-[600px] lg:h-[750px] flex items-center">
                     {/* Background Image with Overlay */}
                     <div className="absolute inset-0 z-0">
                        <img
                           src={heroImage}
                           alt="Modern office building"
                           className="w-full h-full object-cover opacity-60"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                     </div>

                     {/* Content Grid */}
                     <div className="relative z-10 grid lg:grid-cols-2 w-full h-full p-8 md:p-16 lg:p-20 items-center">
                        {/* Left Side: Text Content */}
                        <div className="space-y-4 max-w-2xl animate-in slide-in-from-left-4 duration-700">
                           <span className="text-gray-300 font-medium tracking-wide">
                              Leading Commercial Real Estate Consultants
                           </span>

                           <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-[1.1] tracking-tight">
                              Premium Commercial
                              <br />
                              Real Estate Solutions
                              <br />
                              in Indore
                           </h1>

                           <p className="text-lg text-gray-300 max-w-md leading-relaxed">
                              Helping businesses find the right commercial space
                              through experience, insight, and trusted
                              partnerships.
                           </p>

                           <div className="flex flex-wrap items-center gap-4 pt-2">
                              <Link href="/services">
                                 <Button
                                    size="lg"
                                    className="bg-[#00712d] hover:bg-[#00712d] text-white font-bold h-14 px-8 rounded-lg transition-all border-none"
                                 >
                                    Explore Services
                                 </Button>
                              </Link>
                              <Link href="/contact">
                                 <Button
                                    size="lg"
                                    variant="outline"
                                    className="bg-[#171717] hover:bg-[#171717] text-white border-none h-14 px-8 rounded-lg font-bold transition-all"
                                 >
                                    Contact Us
                                 </Button>
                              </Link>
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
                        <img
                           src={cardCollab}
                           className="w-full h-full object-cover"
                           alt="Collaboration"
                        />
                        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
                           <div className="w-5 h-5 rounded-full bg-[#009e4d] flex items-center justify-center">
                              <Plus className="w-3 h-3 text-white" />
                           </div>
                           <span className="text-xs font-bold text-foreground">
                              7,000+ Properties
                           </span>
                        </div>
                     </div>

                     <div className="flex items-center justify-between px-2 pb-2">
                        <div className="flex -space-x-3">
                           <Avatar className="border-2 border-white w-10 h-10">
                              <AvatarImage src={avatar1} />
                           </Avatar>
                           <Avatar className="border-2 border-white w-10 h-10">
                              <AvatarImage src={avatar2} />
                           </Avatar>
                           <div className="w-10 h-10 rounded-full bg-[#009e4d] border-2 border-white flex items-center justify-center text-white">
                              <Plus className="w-4 h-4" />
                           </div>
                        </div>
                        <div className="text-right">
                           <span className="block font-bold text-xl text-foreground">
                              20+ Years
                           </span>
                           <span className="text-xs text-muted-foreground font-medium">
                              Of Experience
                           </span>
                        </div>
                     </div>
                  </div>

                  {/* Mobile Version of the Card */}
                  <div className="lg:hidden mt-4 w-full bg-white rounded-[2rem] p-4 shadow-xl">
                     <div className="relative rounded-2xl overflow-hidden mb-4 h-48">
                        <img
                           src={cardCollab}
                           className="w-full h-full object-cover"
                           alt="Collaboration"
                        />
                        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
                           <div className="w-5 h-5 rounded-full bg-[#009e4d] flex items-center justify-center">
                              <Plus className="w-3 h-3 text-white" />
                           </div>
                           <span className="text-xs font-bold text-foreground">
                              7,000+ Properties
                           </span>
                        </div>
                     </div>
                     <div className="flex items-center justify-between px-2">
                        <div className="flex -space-x-3">
                           <Avatar className="border-2 border-white w-10 h-10">
                              <AvatarImage src={avatar1} />
                           </Avatar>
                           <Avatar className="border-2 border-white w-10 h-10">
                              <AvatarImage src={avatar2} />
                           </Avatar>
                           <div className="w-10 h-10 rounded-full bg-[#009e4d] border-2 border-white flex items-center justify-center text-white">
                              <Plus className="w-4 h-4" />
                           </div>
                        </div>
                        <div className="text-right">
                           <span className="block font-bold text-xl text-foreground">
                              20+ Years
                           </span>
                           <span className="text-xs text-muted-foreground font-medium">
                              Of Experience
                           </span>
                        </div>
                     </div>
                  </div>
               </div>
            </section>

            {/* STATS SECTION */}
            <section className="py-8 px-28 border-b border-gray-100 bg-white">
               <div className="container mx-auto px-4 md:px-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100">
                     {[
                        { label: "Experience", value: "20+" },
                        { label: "Properties Handled", value: "7,000+" },
                        { label: "Builder Network", value: "Strong" },
                        { label: "Client Focused", value: "100%" },
                     ].map((stat, i) => (
                        <div key={i} className="p-4">
                           <h3 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-2">
                              {stat.value}
                           </h3>
                           <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">
                              {stat.label}
                           </p>
                        </div>
                     ))}
                  </div>
               </div>
            </section>

            {/* ABOUT SECTION */}
            <section className="py-14 px-24 bg-white">
               <div className="container mx-auto px-4 md:px-6">
                  <div className="grid lg:grid-cols-2 gap-20 items-center">
                     {/* Image Grid Composition */}
                     <div className="flex gap-4 sm:gap-6 items-start">
                        {/* Left Image (Meeting Room) */}
                        <div className="w-1/2 pt-16 relative">
                           <div className="rounded-[2rem] overflow-hidden aspect-[4/5] shadow-lg relative group">
                              <img
                                 src={aboutMeeting}
                                 alt="Meeting"
                                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />

                              {/* Floating Badge Top Right */}
                              <div className="absolute top-4 right-4 bg-[#00712d] w-12 h-12 rounded-xl flex items-center justify-center shadow-lg text-white animate-in zoom-in duration-500 delay-300">
                                 <Users className="w-6 h-6" />
                              </div>
                           </div>
                           <div className="absolute -top-4 left-0 text-xs font-bold text-gray-500 bg-white px-2 py-1 rounded shadow-sm opacity-0">
                              Consultancy
                           </div>
                        </div>

                        {/* Right Image (Standing Group) */}
                        <div className="w-1/2 relative">
                           <div className="rounded-[2rem] overflow-hidden aspect-[3/5] shadow-lg relative group">
                              <img
                                 src={aboutStanding}
                                 alt="Lounge"
                                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />

                              {/* Floating Badge Bottom Left */}
                              <div className="absolute bottom-4 left-4 bg-[#00712d] w-12 h-12 rounded-xl flex items-center justify-center shadow-lg text-white animate-in zoom-in duration-500 delay-500">
                                 <Users className="w-6 h-6" />
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Content */}
                     <div className="space-y-8 pl-0 lg:pl-8">
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-200 text-sm font-bold text-gray-600 bg-transparent">
                           About Office Space
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-[1.1] tracking-tight">
                           Trusted Experts in Commercial Real Estate.
                        </h2>

                        <p className="text-lg text-gray-500 leading-relaxed max-w-lg">
                           Founded by Yogesh Vaishnav, Officespaceindore is a
                           leading B2B consultancy with over 20 years of
                           expertise. We serve corporates, startups, MSMEs, and
                           investors by finding the perfect property solutions.
                        </p>

                        <div className="flex items-center gap-6 pt-2">
                           <Link href="/about">
                              <Button
                                 size="lg"
                                 className="bg-[#00712d] hover:bg-[#008a43] text-white font-bold h-14 px-8 rounded-full shadow-lg shadow-primary/20 transition-all border-none"
                              >
                                 Read Our Story
                              </Button>
                           </Link>

                           <button className="w-14 h-14 rounded-full bg-[#1c4d2e] hover:bg-[#153a22] flex items-center justify-center shadow-lg transition-transform hover:scale-110 group border-none">
                              <Play className="w-5 h-5 text-white fill-white ml-1" />
                           </button>
                        </div>
                     </div>
                  </div>
               </div>
            </section>

            {/* WORKSPACE OPTIONS */}
            <section className="py-24 px-24 bg-gray-50">
               <div className="container mx-auto px-4 md:px-6">
                  <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                     <div className="max-w-xl">
                        <span className="text-[#00712d] font-bold tracking-wider text-sm uppercase mb-2 block">
                           Our Core Services
                        </span>
                        <h2 className="text-4xl font-heading font-bold text-foreground">
                           Strategic solutions for every business need.
                        </h2>
                     </div>
                     <Link href="/services">
                        <Button
                           variant="outline"
                           className="rounded-full px-6 border-2 font-bold hover:bg-[#00712d] hover:text-white hover:border-primary transition-all"
                        >
                           View All Services
                        </Button>
                     </Link>
                  </div>

                  <div className="grid md:grid-cols-3 gap-8">
                     {[
                        {
                           title: "Office Leasing",
                           price: "Custom Solutions",
                           image: heroImage,
                           desc: "Fully furnished & bare shell offices in prime hubs.",
                           icon: Briefcase,
                        },
                        {
                           title: "IT & Corporate Parks",
                           price: "Premium Spaces",
                           image: serviceItPark,
                           desc: "Modern campuses with top-tier infrastructure.",
                           icon: Building,
                        },
                        {
                           title: "Retail & Showrooms",
                           price: "High Footfall",
                           image: serviceRetail,
                           desc: "Strategically located spaces for brands.",
                           icon: ShoppingBag,
                        },
                     ].map((item, i) => (
                        <Card
                           key={i}
                           className="group overflow-hidden border-none shadow-lg rounded-3xl bg-white hover:shadow-2xl transition-all duration-300"
                        >
                           <div className="relative h-44 overflow-hidden">
                              <img
                                 src={item.image}
                                 alt={item.title}
                                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                              />
                              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold text-foreground flex items-center gap-1">
                                 <item.icon className="w-3 h-3 text-[#009e4d]" />
                                 Available
                              </div>
                           </div>
                           <div className="p-8">
                              <div className="flex justify-between items-start mb-2">
                                 <h3 className="text-2xl font-heading font-bold text-foreground">
                                    {item.title}
                                 </h3>
                              </div>
                              <p className="text-muted-foreground mb-2 h-12">
                                 {item.desc}
                              </p>

                              <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                                 <span className="text-sm font-bold text-[#00712d]">
                                    {item.price}
                                 </span>
                                 <Link href="/services">
                                    <Button
                                       size="sm"
                                       className="bg-[#00712d] hover:bg-[#00712d]/90 text-white rounded-full px-6 shadow-lg shadow-primary/20 text-md"
                                    >
                                       Details
                                    </Button>
                                 </Link>
                              </div>
                           </div>
                        </Card>
                     ))}
                  </div>
               </div>
            </section>

            {/* ATMOSPHERE SECTION - Full Width with Parallax feel */}
            <section className="py-14 bg-white overflow-hidden">
               <div className="container mx-auto px-4 md:px-6 mb-12 text-center max-w-3xl">
                  <span className="text-[#00712d] font-bold tracking-wider text-md uppercase mb-3 block">
                     Gallery
                  </span>
                  <h2 className="text-4xl font-heading font-bold text-foreground">
                     Explore our diverse portfolio of premium properties.
                  </h2>
               </div>

               <div 
                  ref={scrollRef}
                  className="flex gap-4 overflow-x-auto pb-4 snap-x no-scrollbar"
               >
                  {/* Gallery Items - duplicated for smooth loop effect */}
                  {[
                     { img: serviceWarehouse, label: "Industrial & Warehousing" },
                     { img: heroImage, label: "Modern Offices" },
                     { img: aboutMeeting, label: "Conference Rooms" },
                     { img: locationDesk, label: "Coworking Spaces" },
                     { img: serviceItPark, label: "IT Parks" },
                     { img: serviceRetail, label: "Retail Spaces" },
                     { img: serviceWarehouse, label: "Logistics" },
                     { img: heroImage, label: "Corporate Offices" },
                  ].map((item, index) => (
                     <div key={index} className="min-w-[300px] md:min-w-[400px] h-[300px] rounded-2xl overflow-hidden relative group shrink-0">
                        <img 
                           src={item.img} 
                           className="w-full h-full object-cover transition-all duration-500" 
                           alt={item.label} 
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                           <span className="text-white font-bold">{item.label}</span>
                        </div>
                     </div>
                  ))}
               </div>
            </section>

            {/* LOCATIONS SECTION - Dark Theme */}
            <section className="py-24 bg-[#0a0a0a] text-white relative overflow-hidden font-sans">
               <div className="container mx-auto px-4 md:px-6 relative z-10">
                  {/* Section Header */}
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
                     <div className="max-w-3xl">
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-700 text-sm font-bold text-gray-300 mb-6">
                           Market Presence
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold leading-tight">
                           Strategically Located Across
                           <br />
                           Indore's Key Business Hubs
                        </h2>
                     </div>
                     <p className="text-gray-400 max-w-xs text-sm leading-relaxed mb-2">
                        We cover all major commercial corridors in Indore.
                     </p>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-16 items-start">
                     {/* Left Column: Location List */}
                     <div className="space-y-8">
                        {[
                           {
                              id: "01",
                              name: "Downtown City Core",
                              desc: "Prime for corporate headquarters and finance.",
                           },
                           {
                              id: "02",
                              name: "IT Park & Super Corridor",
                              desc: "The tech hub for startups and MNCs.",
                           },
                           {
                              id: "03",
                              name: "Vijay Nagar & AB Road",
                              desc: "High-street retail and premium offices.",
                           },
                           {
                              id: "04",
                              name: "Industrial Area (Pithampur)",
                              desc: "Manufacturing and warehousing zones.",
                           },
                           {
                              id: "05",
                              name: "Residential Zones",
                              desc: "Affordable housing projects via Sastamakan.",
                           },
                        ].map((loc, i) => (
                           <div
                              key={i}
                              className="group flex items-center justify-between py-2 cursor-pointer border-b border-transparent hover:border-gray-800 transition-all"
                           >
                              <div className="flex items-start gap-6">
                                 <span className="text-3xl font-heading font-bold text-[#009e4d] opacity-80 group-hover:opacity-100 transition-opacity">
                                    {loc.id}
                                 </span>
                                 <div>
                                    <h3 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-[#009e4d] transition-colors">
                                       {loc.name}
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                       {loc.desc}
                                    </p>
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
                           <img
                              src={locationGroup}
                              alt="Community"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                           />
                           <div className="absolute bottom-4 left-4 bg-transparent flex items-center gap-2">
                              <span className="text-xs font-bold text-white drop-shadow-md">
                                 Verified
                              </span>
                              <div className="w-8 h-8 bg-[#009e4d] rounded-lg flex items-center justify-center">
                                 <Check className="w-4 h-4 text-white" />
                              </div>
                           </div>
                        </div>

                        {/* Right Column Stacked Images */}
                        <div className="flex flex-col gap-4 h-full">
                           {/* Top Right Image */}
                           <div className="relative h-1/2 rounded-[2rem] overflow-hidden group">
                              <img
                                 src={aboutMeeting}
                                 alt="Meeting"
                                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                              <div className="absolute top-4 left-4 flex items-center gap-2">
                                 <div className="w-8 h-8 bg-[#009e4d] rounded-lg flex items-center justify-center">
                                    <Users className="w-4 h-4 text-white" />
                                 </div>
                                 <span className="text-xs font-bold text-white drop-shadow-md">
                                    Network
                                 </span>
                              </div>
                           </div>

                           {/* Bottom Right Image */}
                           <div className="relative h-1/2 rounded-[2rem] overflow-hidden group">
                              <img
                                 src={locationDesk}
                                 alt="Working"
                                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </section>

            {/* WHY CHOOSE US SECTION */}
            <section className="py-24 bg-white">
               <div className="container mx-auto px-4 md:px-6 mb-16">
                  <div className="flex flex-col lg:flex-row justify-between items-end gap-8">
                     <div className="max-w-2xl text-left">
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-200 text-sm font-bold text-gray-600 bg-transparent mb-6">
                           Why choose us
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight">
                           Why Businesses Trust
                           <br />
                           Officespaceindore.
                        </h2>
                     </div>
                     <p className="text-gray-500 max-w-sm text-sm leading-relaxed mb-2 text-right lg:text-left">
                        We provide end-to-end support for all your commercial
                        property needs:
                     </p>
                  </div>
               </div>

               <div className="container mx-auto px-4 md:px-6">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                     {[
                        {
                           icon: Diamond,
                           title: "20+ Years Proven Expertise",
                           image: gallery1,
                        },
                        {
                           icon: Star,
                           title: "7,000+ Properties Handled",
                           image: gallery2,
                        },
                        {
                           icon: Lightbulb,
                           title: "Strong Developer Network",
                           image: gallery3,
                        },
                        {
                           icon: MapPin,
                           title: "Transparent Transactions",
                           image: gallery4,
                        },
                        {
                           icon: Target,
                           title: "Market Feasibility Analysis",
                           image: gallery5,
                        },
                        {
                           icon: Wallet,
                           title: "End-to-End Support",
                           image: gallery1,
                        },
                     ].map((benefit, i) => (
                        <div
                           key={i}
                           className="group relative h-80 rounded-[2rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
                        >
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

            {/* TESTIMONIALS SECTION - SLIDER IMPLEMENTATION */}
            <section className="py-24 bg-white overflow-hidden">
               <div className="container mx-auto px-4 md:px-6">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
                     <div className="max-w-3xl">
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-200 text-sm font-bold text-gray-600 bg-transparent mb-6">
                           Client Success
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight">
                           Driving growth for businesses
                           <br />
                           across Indore.
                        </h2>
                     </div>
                     <Button
                        size="lg"
                        className="bg-[#009e4d] hover:bg-[#008a43] text-white font-bold h-12 px-8 rounded-full shadow-lg shadow-primary/20 transition-all border-none"
                     >
                        See All Stories
                     </Button>
                  </div>

                  {/* Slider Grid */}
                  <div 
                     ref={testimonialScrollRef}
                     className="flex gap-6 overflow-x-auto no-scrollbar pb-8"
                  >
                     {testimonials.map((item, index) => (
                        <div key={index} className="min-w-[320px] md:min-w-[400px] lg:min-w-[450px] shrink-0">
                           {item.type === 'video' ? (
                              <div className="relative rounded-[2rem] overflow-hidden h-[450px] group w-full">
                                 <img
                                    src={item.img}
                                    alt="Client Success"
                                    className="w-full h-full object-cover"
                                 />
                                 <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />

                                 {/* Play Button - Top Left */}
                                 <div className="absolute top-8 left-8">
                                    <button className="w-16 h-16 rounded-full bg-[#ff5722] flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                                       <Play className="w-6 h-6 text-white fill-white ml-1" />
                                    </button>
                                 </div>

                                 {/* Label - Bottom Left */}
                                 <div className="absolute bottom-8 left-8">
                                    <span className="text-white font-medium text-xl drop-shadow-md">
                                       Community-Driven
                                    </span>
                                 </div>

                                 {/* Green Icon - Bottom Right */}
                                 <div className="absolute bottom-8 right-8">
                                    <div className="w-12 h-12 bg-[#00712d] rounded-xl flex items-center justify-center shadow-lg text-white">
                                       <Users className="w-6 h-6" />
                                    </div>
                                 </div>
                              </div>
                           ) : (
                              <div className="bg-[#f5f5f7] rounded-[2rem] p-10 flex flex-col h-[450px] w-full relative">
                                 {/* Stars */}
                                 <div className="flex gap-1 mb-6">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                       <Star
                                          key={star}
                                          className="w-4 h-4 fill-[#ff914d] text-[#ff914d]"
                                       />
                                    ))}
                                 </div>

                                 {/* Text */}
                                 <p className="text-gray-600 text-lg leading-relaxed mb-8 font-medium">
                                    {item.text}
                                 </p>

                                 {/* User Profile - Bottom */}
                                 <div className="flex items-center gap-4 mt-auto">
                                    <Avatar className="w-10 h-10 border-none bg-transparent">
                                       <AvatarImage src={item.avatar} className="object-cover rounded-full" />
                                       <AvatarFallback>{item.initials}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                       <h4 className="font-bold text-gray-900 text-[15px] leading-tight">
                                          {item.author}
                                       </h4>
                                       <p className="text-[13px] text-gray-500 font-medium">
                                          {item.role}
                                       </p>
                                    </div>
                                 </div>

                                 {/* Quote Icon - Bottom Right - Faint */}
                                 <Quote className="absolute bottom-10 right-10 w-12 h-12 text-gray-200/50 fill-gray-200/50 rotate-180" />
                              </div>
                           )}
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
                           Let’s Find the Right Space for Your Business
                        </h2>
                        <p className="text-lg text-muted-foreground">
                           Whether you’re expanding, relocating, or investing —
                           our experts guide you every step of the way.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                           <Link href="/contact">
                              <Button
                                 size="lg"
                                 className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-10 rounded-full shadow-xl shadow-primary/20"
                              >
                                 Call Us Today
                              </Button>
                           </Link>
                           <Link href="/services">
                              <Button
                                 size="lg"
                                 variant="outline"
                                 className="h-14 px-10 rounded-full font-bold border-2"
                              >
                                 View Services
                              </Button>
                           </Link>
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