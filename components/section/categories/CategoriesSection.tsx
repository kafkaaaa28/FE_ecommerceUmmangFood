// components/section/CategoriesSection.tsx
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Flame, Fish, Utensils, Leaf, Package, Gift, Star } from 'lucide-react';

const categories = [
  { id: 1, name: 'Sambal Terasi', icon: Flame, slug: 'sambal-terasi' },
  { id: 2, name: 'Terasi', icon: Fish, slug: 'terasi' },
  { id: 3, name: 'Sambal Awur', icon: Utensils, slug: 'sambal-awur' },
  { id: 4, name: 'Sambal Rumahan', icon: Leaf, slug: 'sambal-rumahan' },
  { id: 5, name: 'Paket Hemat', icon: Package, slug: 'paket-hemat' },
  { id: 7, name: 'Best Seller', icon: Star, slug: 'best-seller' },
];

export function CategoriesSection() {
  return (
    <section className="py-10">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-sm font-medium text-[#84142D]">Jelajahi Produk</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950">Kategori Pilihan</h2>
          </div>

          <Link href="/categories" className="text-sm font-medium text-neutral-500 transition-colors hover:text-[#84142D]">
            Lihat Semua
          </Link>
        </div>

        <div className="overflow-x-auto p-2  scrollbar-hide">
          <div className="flex min-w-max gap-3">
            {categories.map((category, index) => {
              const Icon = category.icon;

              return (
                <motion.div key={category.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: index * 0.04 }} viewport={{ once: true }}>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="group flex min-w-[150px] items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#84142D]/30 hover:bg-[#84142D]/[0.03] hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 transition-colors group-hover:bg-[#84142D]">
                      <Icon className="h-5 w-5 text-neutral-700 transition-colors group-hover:text-white" />
                    </div>

                    <span className="text-sm font-medium text-neutral-800 transition-colors group-hover:text-[#84142D]">{category.name}</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
