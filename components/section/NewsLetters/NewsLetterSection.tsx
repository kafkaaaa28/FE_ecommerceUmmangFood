'use client';

import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      toast.success('Berhasil berlangganan', {
        description: 'Kami akan mengirimkan info promo dan produk terbaru.',
      });

      setEmail('');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <section className="py-14">
      <div className="container mx-auto ">
        <div className="relative mx-auto overflow-hidden rounded-3xl border border-neutral-200 bg-[#84142D] px-6 py-10 text-white shadow-sm md:px-12 md:py-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(132,20,45,0.75),transparent_35%)]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#84142D]/40 via-transparent to-transparent" />

          <div className="relative z-10 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <h2 className="mt-2 max-w-xl text-3xl font-semibold tracking-tight md:text-4xl">Dapatkan promo dan produk sambal terbaru lebih dulu.</h2>

              <p className="mt-4 max-w-lg text-sm leading-6 text-neutral-300 md:text-base">Berlangganan untuk menerima info diskon, paket hemat, rekomendasi produk, dan peluncuran varian baru.</p>
            </div>

            <div>
              <form onSubmit={handleSubscribe} className="rounded-2xl border border-white/10 bg-white/10 p-2 backdrop-blur">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    <Input type="email" placeholder="Email Anda" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 border-white/10 bg-white text-neutral-950 pl-10 placeholder:text-neutral-500" required />
                  </div>

                  <Button type="submit" disabled={isLoading} className="cursor-pointer h-11 bg-[#84142D] px-5 text-white hover:bg-[#6f0f25]">
                    <Send className="mr-2 h-4 w-4" />
                    {isLoading ? 'Memproses...' : 'Daftar'}
                  </Button>
                </div>
              </form>

              <p className="mt-3 text-xs leading-5 text-neutral-400">Tanpa spam. Hanya informasi promo, produk baru, dan penawaran pilihan.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
