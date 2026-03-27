import Link from "next/link";
import { LayoutDashboard, ShoppingBag, Type, LogOut } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-neutral-950 overflow-hidden text-neutral-200">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-black flex flex-col justify-between">
        <div>
          <div className="h-20 flex items-center px-8 border-b border-white/10">
            <h1 className="text-xl font-serif font-bold tracking-widest text-white">BIAS ADMIN</h1>
          </div>
          <nav className="p-4 space-y-2 mt-4">
            <Link href="/admin" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors font-light">
              <LayoutDashboard size={18} className="text-accent" />
              <span>Dashboard</span>
            </Link>
            <Link href="/admin/brands" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors font-light">
              <ShoppingBag size={18} className="text-accent" />
              <span>Manage Brands</span>
            </Link>
            <Link href="/admin/content" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors font-light">
              <Type size={18} className="text-accent" />
              <span>Site Content</span>
            </Link>
          </nav>
        </div>
        <div className="p-4 border-t border-white/10">
          <Link href="/" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-neutral-500 hover:text-white font-light">
            <LogOut size={18} />
            <span>Return to Site</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-12 bg-background">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
