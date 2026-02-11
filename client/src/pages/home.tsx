        {/* ABOUT SECTION */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              
              {/* Image Grid Composition */}
              <div className="flex gap-4 sm:gap-6 items-start">
                 {/* Left Image (Meeting Room) */}
                 <div className="w-1/2 pt-16 relative">
                    <div className="rounded-[2rem] overflow-hidden aspect-[4/5] shadow-lg relative group">
                       <img src={meetingRoom} alt="Meeting" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
                       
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
                       <img src={loungeArea} alt="Lounge" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
                       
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