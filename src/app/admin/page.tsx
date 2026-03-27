import { prisma } from "@/lib/prisma";
import { Users, ShoppingBag, TrendingUp, Eye } from "lucide-react";

export default async function AdminDashboard() {
  const brandCount = await prisma.brand.count();

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-serif font-bold text-white">Platform Overview</h1>
        <p className="text-neutral-400 font-light">Welcome back. Manage your global brand portfolio and content.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass p-6 rounded-2xl border border-white/5 bg-white/2 space-y-4">
          <div className="flex justify-between items-center text-accent">
            <ShoppingBag size={24} />
          </div>
          <p className="text-3xl font-serif text-white">{brandCount}</p>
          <p className="text-xs uppercase tracking-widest text-neutral-500 font-bold">Total Brands</p>
        </div>
        <div className="glass p-6 rounded-2xl border border-white/5 bg-white/2 space-y-4">
          <div className="flex justify-between items-center text-accent">
            <Users size={24} />
          </div>
          <p className="text-3xl font-serif text-white">0</p>
          <p className="text-xs uppercase tracking-widest text-neutral-500 font-bold">New Inquiries</p>
        </div>
        <div className="glass p-6 rounded-2xl border border-white/5 bg-white/2 space-y-4">
          <div className="flex justify-between items-center text-accent">
            <Eye size={24} />
          </div>
          <p className="text-3xl font-serif text-white">0</p>
          <p className="text-xs uppercase tracking-widest text-neutral-500 font-bold">Platform Views</p>
        </div>
        <div className="glass p-6 rounded-2xl border border-white/5 bg-white/2 space-y-4">
          <div className="flex justify-between items-center text-accent">
            <TrendingUp size={24} />
          </div>
          <p className="text-3xl font-serif text-white">Healthy</p>
          <p className="text-xs uppercase tracking-widest text-neutral-500 font-bold">System Status</p>
        </div>
      </div>
    </div>
  );
}
