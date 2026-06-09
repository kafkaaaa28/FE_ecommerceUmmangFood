// components/section/Footer.tsx
'use client';

import Link from 'next/link';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, Heart, Shield, Truck, CreditCard, PackageCheck } from 'lucide-react';
import Image from 'next/image';

const footerLinks = {
  company: [
    { name: 'Tentang Kami', href: '/about' },
    { name: 'Produk', href: '/products' },
    { name: 'Best Seller', href: '/best-seller' },
    { name: 'Reseller', href: '/reseller' },
  ],
  help: [
    { name: 'Pusat Bantuan', href: '/help' },
    { name: 'Hubungi Kami', href: '/contact' },
    { name: 'Cara Pemesanan', href: '/how-to-order' },
    { name: 'Pengiriman', href: '/shipping' },
  ],
  legal: [
    { name: 'Syarat & Ketentuan', href: '/terms' },
    { name: 'Kebijakan Privasi', href: '/privacy' },
    { name: 'Kebijakan Pengembalian', href: '/returns' },
  ],
  social: [
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#84142D] to-[#6f0f25] rounded-3xl text-white">
      <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/ummangLogo.png" alt="Ummang Logo" width={40} height={40} />

              <div>
                <p className="text-lg font-semibold tracking-tight">Ummang Food</p>
                <p className="text-xs text-neutral-200">Pedas autentik, rasa rumahan</p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-neutral-200">Pilihan sambal dan terasi khas Nusantara untuk menemani setiap hidangan. Dibuat dari bahan pilihan dengan cita rasa yang kuat, gurih, dan bikin nagih.</p>

            <div className="mt-6 flex gap-3">
              {footerLinks.social.map((social) => {
                const Icon = social.icon;

                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-neutral-300 transition-all hover:border-[#84142D] hover:bg-[#84142D] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <FooterColumn title="Perusahaan" links={footerLinks.company} />
            <FooterColumn title="Bantuan" links={footerLinks.help} />
            <FooterColumn title="Legal" links={footerLinks.legal} />
          </div>
        </div>

        <div className="mt-12 grid gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:grid-cols-2 md:p-6">
          <div>
            <h3 className="text-sm font-semibold text-white">Kontak Kami</h3>

            <div className="mt-4 space-y-3">
              <ContactItem icon={MapPin} text="Jl. Sekejati V Gg. Pelita II No.204A, Sukapada, Kec. Cibeunying Kidul, Kota Bandung, Jawa Barat 40125" />
              <ContactItem icon={Phone} text="+62 895-4230-5487" />
              <ContactItem icon={Mail} text="UmmangFood@gmail.com" />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <BenefitItem icon={Truck} label="Pengiriman Cepat" />
            <BenefitItem icon={Shield} label="Belanja Aman" />
            <BenefitItem icon={PackageCheck} label="Produk Terjamin" />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-neutral-200">© {new Date().getFullYear()} Ummang Food</p>

          <div className="flex items-center gap-3 text-sm text-neutral-200">
            <span>Metode Pembayaran</span>
            <div className="flex items-center gap-2 text-neutral-200">
              <CreditCard className="h-5 w-5" />
              <div className="h-6 w-10 rounded-md border border-white/10 bg-white/5" />
              <div className="h-6 w-10 rounded-md border border-white/10 bg-white/5" />
              <div className="h-6 w-10 rounded-md border border-white/10 bg-white/5" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: {
    name: string;
    href: string;
  }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white">{title}</h3>

      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.name}>
            <Link href={link.href} className="text-sm text-neutral-200 transition-colors hover:text-white">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactItem({ icon: Icon, text }: { icon: React.ElementType; text: string }) {
  return (
    <div className="flex items-start gap-3 text-sm text-neutral-200">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#B43A55]" />
      <span>{text}</span>
    </div>
  );
}

function BenefitItem({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <Icon className="h-5 w-5 text-[#B43A55]" />
      <p className="mt-3 text-sm font-medium text-neutral-200">{label}</p>
    </div>
  );
}
