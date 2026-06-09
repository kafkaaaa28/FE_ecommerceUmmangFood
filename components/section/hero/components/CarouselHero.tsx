'use client';

import Image from 'next/image';
import Autoplay from 'embla-carousel-autoplay';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import TerasiWebp from '../webp/Terasi.webp';
import SambalTerasiWebp from '../webp/SambalTerasi.webp';
import SambalAwurWebp from '../webp/SambalAwur.webp';
const slides = [
  {
    id: 1,
    title: 'Terasi Khas Bandung',
    desc: 'Aroma kuat, rasa autentik untuk masakan yang lebih nikmat.',
    image: TerasiWebp,
  },
  {
    id: 2,
    title: 'Sambal Terasi Pedas Mantap',
    desc: 'Perpaduan pedas dan gurih, cocok untuk semua hidangan.',
    image: SambalTerasiWebp,
  },
  {
    id: 3,
    title: 'Sambal Awur Spesial',
    desc: 'Rasa unik dengan sensasi pedas yang bikin nagih.',
    image: SambalAwurWebp,
  },
];

export function CarouselHero() {
  return (
    <section className="relative h-[30vh] md:h-[35vh] lg:h-[60vh] w-full overflow-hidden">
      <Carousel
        opts={{ loop: true }}
        plugins={[
          Autoplay({
            delay: 4000,
            stopOnInteraction: false,
          }),
        ]}
        className="h-full w-full"
      >
        <CarouselContent className="h-screen ">
          {slides.map((slide) => (
            <CarouselItem key={slide.id} className="">
              <div className="relative h-[30vh] md:h-[35vh] lg:h-[60vh] overflow-hidden rounded-lg">
                <div className="absolute inset-y-0 right-0 w-[65%] flex items-center justify-end">
                  <Image src={slide.image} alt={slide.title} width={500} height={400} className="object-cover object-right -translate-y-6 translate-x-8" />
                </div>

                <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#84142D] via-[#84142D] md:via-40% lg:via-68% to-transparent" />

                <div className="relative z-30 flex h-full w-full flex-col justify-center px-5 text-white sm:px-8 md:h-full md:w-[66%] md:px-16">
                  <span className="inline-block w-fit rounded-full bg-white/20 px-2.5 py-1 text-[10px] sm:text-xs md:px-3 md:text-sm">WAKTU TERBATAS</span>

                  <h1 className="mt-3 max-w-[260px] text-2xl font-bold leading-tight sm:max-w-sm sm:text-3xl md:mt-4 md:max-w-none md:text-5xl">{slide.title}</h1>

                  <p className="mt-3 max-w-[240px] text-xs leading-relaxed sm:max-w-sm sm:text-sm md:mt-4 md:max-w-md md:text-base">{slide.desc}</p>

                  <Button className="mt-4 h-7 w-fit cursor-pointer px-3 text-xs bg-white text-red-600 hover:bg-gray-100 md:mt-6 md:h-10 md:px-4 md:text-sm">Belanja Sekarang →</Button>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
