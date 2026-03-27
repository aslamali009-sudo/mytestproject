"use client";

import { useEffect, useState } from "react";
import { getBrands, deleteBrand } from "@/actions/brands";
import { Trash2, Plus, Edit } from "lucide-react";
import Link from "next/link";

export default function AdminBrands() {
  const [brands, setBrands] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBrands();
  }, []);

  async function loadBrands() {
    const data = await getBrands();
    setBrands(data);
    setLoading(false);
  }

  async function handleDelete(id: string) {
    if (confirm("Are you sure you want to delete this brand?")) {
      await deleteBrand(id);
      loadBrands();
    }
  }

  return (
    <div className="space-y-12 pb-20">
      <div className="flex justify-between items-center">
        <div className="space-y-4">
          <h1 className="text-4xl font-serif font-bold text-white">Manage Brands</h1>
          <p className="text-neutral-400 font-light">Add, update, or remove brands from your portfolio.</p>
        </div>
        <Link href="/admin/brands/new" className="btn-primary inline-flex items-center space-x-2 py-3 px-6">
          <Plus size={16} />
          <span>Add Brand</span>
        </Link>
      </div>

      <div className="glass rounded-[2rem] border border-white/5 bg-white/2 overflow-hidden">
        {loading ? (
          <p className="p-8 text-neutral-500">Loading brands...</p>
        ) : (
          <table className="w-full text-left text-sm font-light text-neutral-300">
            <thead className="bg-white/5 border-b border-white/5 text-xs uppercase tracking-widest text-neutral-500 font-bold">
              <tr>
                <th className="px-6 py-5">Brand Name</th>
                <th className="px-6 py-5">Category</th>
                <th className="px-6 py-5">Stores</th>
                <th className="px-6 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {brands.map((brand) => (
                <tr key={brand.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-6 font-semibold font-serif text-lg text-white">{brand.name}</td>
                  <td className="px-6 py-6 text-accent">{brand.category}</td>
                  <td className="px-6 py-6 truncate max-w-xs">{brand.presence || "N/A"}</td>
                  <td className="px-6 py-6 text-right space-x-4">
                    <button className="text-blue-500 hover:text-blue-400 transition-colors">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => handleDelete(brand.id)} className="text-red-500 hover:text-red-400 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {brands.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-neutral-500">No brands found. Click "Add Brand" to create one.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
