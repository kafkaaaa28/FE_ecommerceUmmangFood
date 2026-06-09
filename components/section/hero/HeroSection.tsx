import { CarouselHero } from './components/CarouselHero';
import { CountUpHero } from './components/CountUpHero';

export default function HeroSection() {
  return (
    <div className="w-full ">
      <CarouselHero />
      <CountUpHero />
    </div>
  );
}
