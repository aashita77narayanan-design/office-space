        {/* COMMUNITY/VISION SECTION */}
        <section className="py-24 bg-white">
           <div className="container mx-auto px-4 md:px-6 text-center mb-16">
               <span className="text-primary font-bold tracking-wider text-sm uppercase mb-3 block">Why Choose Us</span>
               <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
                  Where Visionaries Come to Work, Together.
               </h2>
           </div>

           <div className="container mx-auto px-4 md:px-6">
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                     { icon: Wifi, title: "Super Fast Internet" },
                     { icon: Calendar, title: "Flexible Membership" },
                     { icon: Users, title: "Vibrant Community" },
                     { icon: Coffee, title: "Premium Coffee & Tea" },
                     { icon: Lock, title: "Secure Access 24/7" },
                     { icon: Printer, title: "Business Class Printing" },
                  ].map((benefit, i) => (
                     <div key={i} className="group bg-white rounded-[2rem] p-8 border border-gray-100 hover:border-[#009e4d] hover:shadow-2xl transition-all duration-300 cursor-pointer text-left">
                        <div className="w-16 h-16 rounded-2xl bg-green-50 group-hover:bg-[#009e4d] flex items-center justify-center mb-6 transition-colors duration-300">
                           <benefit.icon className="w-8 h-8 text-[#009e4d] group-hover:text-white transition-colors duration-300" />
                        </div>
                        <h3 className="text-2xl font-heading font-bold text-foreground mb-3 group-hover:text-[#009e4d] transition-colors">{benefit.title}</h3>
                        <p className="text-gray-500 leading-relaxed mb-6">
                           Distinctively re-engineer revolutionary meta-services and premium architectures.
                        </p>
                        <div className="flex items-center gap-2 text-sm font-bold text-foreground group-hover:text-[#009e4d] transition-colors">
                           <span>Read More</span>
                           <ArrowRight className="w-4 h-4" />
                        </div>
                     </div>
                  ))}
               </div>
           </div>
        </section>