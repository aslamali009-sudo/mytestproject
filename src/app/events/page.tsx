"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight, Star, Plus } from "lucide-react";
import Image from "next/image";

const events = [
  {
    title: "Alain Ducasse Specialty Coffee Premiere",
    brand: "Alain Ducasse",
    date: "April 12, 2026",
    location: "City Walk, Dubai",
    description: "Experience the art of roasting. Join us for an exclusive unveiling of the newest specialty blends personally curated for the Middle East market.",
    image: "/dining_brand_bg_1774547921100.png"
  },
  {
    title: "American Vintage SS26 Collection Preview",
    brand: "American Vintage",
    date: "May 5, 2026",
    location: "Dubai Mall, UAE",
    description: "An intimate showcase of the Spring/Summer 2026 'Second Skin' collection. Explore the palette of the upcoming season with our master stylists.",
    image: "/fashion_brand_bg_1774547868766.png"
  },
  {
    title: "The Face Shop UAE Skin-First Workshop",
    brand: "The Face Shop UAE",
    date: "May 20, 2026",
    location: "Dubai Marina Mall, UAE",
    description: "Unlock the secrets of Clean Beauty. A deep-dive workshop into natural ingredients and personalized K-beauty skincare routines.",
    image: "/beauty_brand_bg_1774547894746.png"
  }
];

export default function EventsPage() {
  return (
    <div className="flex flex-col w-full pt-40 pb-40 px-6 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="max-w-3xl mb-32 section-header text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent">Retail Ecosystem Highlights</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-semibold mb-10 leading-tight"
          >
            Curating <br /> <span className="text-neutral-500">Premium Experiences</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-neutral-400 font-light leading-relaxed max-w-xl"
          >
            Explore our curated calendar of brand activations, seasonal previews, and exclusive retail events across our 16 UAE locations.
          </motion.p>
        </div>

        {/* Featured News / Event Highlights */}
        <div className="mb-40 grid lg:grid-cols-12 gap-12 items-center bg-white/2 glass p-12 lg:p-20 rounded-[3rem] border border-white/5">
           <div className="lg:col-span-12 space-y-6 mb-8 lg:mb-12">
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent">Spotlight Engagement</span>
              <h2 className="text-4xl md:text-5xl font-serif font-semibold leading-tight">Elevating Retail Dynamics <br /> through Strategic Events</h2>
           </div>
           
           <div className="lg:col-span-7 aspect-[16/9] relative rounded-[2rem] overflow-hidden shadow-2xl">
              <Image 
                src="/premium_retail_hero_1774547784373.png" 
                alt="Featured Event Showcase" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
           </div>

           <div className="lg:col-span-5 space-y-8">
              <p className="text-neutral-500 font-light leading-relaxed italic text-lg">
                At BIAS Retail LLC, we believe that retail is more than a transaction — it's an immersive multi-sensory journey. Our events are meticulously designed to foster deeper brand emotional connections.
              </p>
              <div className="pt-4 flex flex-col space-y-6 border-t border-white/10">
                 {["Immersive Brand Workshops", "Seasonal Lifestyle Previews", "Exclusive Partner Activations"].map(feat => (
                   <div key={feat} className="flex items-center space-x-3 text-white text-sm font-light">
                      <Star size={16} className="text-accent" />
                      <span>{feat}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Calendar List */}
        <div className="space-y-12">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl font-serif font-semibold">Event Calendar</h2>
            <p className="text-xs uppercase tracking-[0.4em] text-neutral-500 font-bold underline decoration-accent underline-offset-8 decoration-2">Full Calendar</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {events.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass group relative overflow-hidden rounded-[2.5rem] bg-white/2 border border-white/5 transition-all hover:-translate-y-2 hover:border-accent/30"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image src={event.image} alt={event.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute top-6 right-6 glass p-2 rounded-full border border-white/10 text-white group-hover:bg-accent group-hover:text-black transition-all">
                     <Plus size={16} />
                  </div>
                </div>

                <div className="p-10 space-y-6">
                  <div className="flex items-center justify-between">
                     <span className="text-[10px] uppercase tracking-widest font-bold text-accent bg-accent/10 px-3 py-1 rounded-md">{event.brand}</span>
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-white leading-tight group-hover:text-accent transition-colors">{event.title}</h3>
                  <div className="space-y-4 text-neutral-500 font-light text-sm">
                    <p className="italic">"{event.description}"</p>
                    <div className="flex items-center space-x-6 pt-4 border-t border-white/10">
                      <div className="flex items-center space-x-2">
                         <Calendar size={14} className="text-accent/50" />
                         <span className="text-[10px] uppercase tracking-widest font-bold">{event.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                         <MapPin size={14} className="text-accent/50" />
                         <span className="text-[10px] uppercase tracking-widest font-bold">{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-10 pb-10">
                  <button className="inline-flex items-center space-x-3 text-[10px] font-bold uppercase tracking-[0.4em] text-white hover:text-accent transition-colors">
                    <span>Reserve Spot</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
