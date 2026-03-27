"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBrand } from "@/actions/brands";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

export default function NewBrand() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      tagline: formData.get("tagline") as string,
      description: formData.get("description") as string,
      details: formData.get("details") as string,
      image: formData.get("image") as string,
      website: formData.get("website") as string,
      presence: formData.get("presence") as string,
    };
    
    await createBrand(data);
    router.push("/admin/brands");
  };

  return (
    <div className="space-y-12 pb-20 max-w-4xl mx-auto">
      <Link href="/admin/brands" className="inline-flex items-center space-x-2 text-neutral-500 hover:text-white transition-colors uppercase tracking-[0.2em] text-[10px] font-bold">
        <ArrowLeft size={14} />
        <span>Back to Brands</span>
      </Link>

      <div className="space-y-4">
        <h1 className="text-4xl font-serif font-bold text-white">Add New Brand</h1>
        <p className="text-neutral-400 font-light">Input the official details for the new global curation.</p>
      </div>

      <div className="glass p-10 lg:p-14 rounded-[3rem] border border-white/5 bg-white/2 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] -z-10" />
        
        <form onSubmit={handleSubmit} className="space-y-10 group/form">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-neutral-500 px-1">Brand Name *</label>
              <input name="name" type="text" required placeholder="e.g. American Vintage" className="w-full bg-white/2 border-b border-white/10 py-4 px-1 text-white placeholder:text-neutral-600 focus:outline-none focus:border-accent transition-all text-sm font-light" />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-neutral-500 px-1">Category *</label>
              <input name="category" type="text" required placeholder="e.g. Fashion & Footwear" className="w-full bg-white/2 border-b border-white/10 py-4 px-1 text-white placeholder:text-neutral-600 focus:outline-none focus:border-accent transition-all text-sm font-light" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-neutral-500 px-1">Tagline</label>
              <input name="tagline" type="text" placeholder="e.g. The Art of Second Skin" className="w-full bg-white/2 border-b border-white/10 py-4 px-1 text-white placeholder:text-neutral-600 focus:outline-none focus:border-accent transition-all text-sm font-light" />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-neutral-500 px-1">Image URL *</label>
              <input name="image" type="url" required placeholder="https://..." className="w-full bg-white/2 border-b border-white/10 py-4 px-1 text-white placeholder:text-neutral-600 focus:outline-none focus:border-accent transition-all text-sm font-light" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-neutral-500 px-1">Official Website</label>
              <input name="website" type="url" placeholder="https://..." className="w-full bg-white/2 border-b border-white/10 py-4 px-1 text-white placeholder:text-neutral-600 focus:outline-none focus:border-accent transition-all text-sm font-light" />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-neutral-500 px-1">Presence Overview</label>
              <input name="presence" type="text" placeholder="e.g. 16 Stores across UAE" className="w-full bg-white/2 border-b border-white/10 py-4 px-1 text-white placeholder:text-neutral-600 focus:outline-none focus:border-accent transition-all text-sm font-light" />
            </div>
          </div>
          
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-neutral-500 px-1">Short Description</label>
            <textarea name="description" rows={3} placeholder="A short overview of the brand..." className="w-full bg-white/2 border-b border-white/10 py-4 px-1 text-white placeholder:text-neutral-600 focus:outline-none focus:border-accent transition-all text-sm font-light resize-y" />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-neutral-500 px-1">Detailed Story</label>
            <textarea name="details" rows={6} placeholder="Extended information about operations and heritage..." className="w-full bg-white/2 border-b border-white/10 py-4 px-1 text-white placeholder:text-neutral-600 focus:outline-none focus:border-accent transition-all text-sm font-light resize-y" />
          </div>

          <div className="pt-8">
            <button disabled={loading} type="submit" className="btn-primary inline-flex items-center space-x-4 bg-white text-black py-4 px-12 group/btn disabled:opacity-50">
              {loading ? (
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Saving...</span>
              ) : (
                <>
                  <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Save Brand</span>
                  <Save size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
