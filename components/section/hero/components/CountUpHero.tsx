'use client';

import CountUp from '@/components/ui/countup';
import { MapPin, ShoppingCart, UserStar } from 'lucide-react';
export const CountUpHero = () => {
  return (
    <section className="w-full py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-8 px-4 md:flex-row md:gap-12">
        <div className="flex gap-7">
          <div className="flex flex-col items-center text-center">
            <CountUp from={0} to={1250} separator="." duration={2} className="text-3xl font-bold text-gray-900 md:text-4xl" />
            <div className="mt-1 flex items-center gap-1">
              <ShoppingCart className="mx-auto h-5 w-5 text-gray-500" />
              <span className="mt-1 text-sm text-gray-500">Produk Terjual</span>
            </div>
          </div>

          <div className="h-10 w-px bg-gray-300 md:block" />

          <div className="flex flex-col items-center text-center">
            <div className="flex items-end gap-1">
              <CountUp from={0} to={98} duration={2} delay={0.2} className="text-3xl font-bold text-gray-900 md:text-4xl" />
              <span className="text-xl font-bold text-gray-900 md:text-2xl">%</span>
            </div>
            <div className="mt-1 flex items-center gap-1">
              <UserStar className="mx-auto h-5 w-5 text-gray-500" />
              <span className="mt-1 text-sm text-gray-500">Pelanggan Puas</span>
            </div>
          </div>
        </div>
        <div className="flex gap-7">
          <div className="hidden h-10 w-px bg-gray-300 md:block" />
          <div className="flex flex-col items-center text-center">
            <div className="flex items-end gap-1">
              <CountUp from={0} to={30} duration={2} delay={0.2} className="text-3xl font-bold text-gray-900 md:text-4xl" />
              <span className="text-xl font-bold text-gray-900 md:text-2xl">+</span>
            </div>
            <div className="flex gap-2">
              <MapPin className="mx-auto h-5 w-5 text-gray-500" />
              <span className="mt-1 text-sm text-gray-500">Provinsi Terlayani</span>
            </div>
          </div>
          <div className="h-10 w-px bg-gray-300 md:block" />

          <div className="flex flex-col items-center text-center">
            <CountUp from={0} to={4.8} separator="." duration={2} delay={0.4} className="text-3xl font-bold text-gray-900 md:text-4xl" />

            <div className="mt-1 flex items-center gap-1">
              <span className="text-sm text-gray-500">Rating</span>

              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-3 w-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
