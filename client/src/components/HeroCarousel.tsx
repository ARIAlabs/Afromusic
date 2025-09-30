import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  gradient: string;
  action?: () => void;
}

const slides: HeroSlide[] = [
  {
    id: "1",
    title: "Discover Afrobeat",
    subtitle: "Explore the rhythms that move the world",
    gradient: "from-neon-blue/40 via-neon-purple/40 to-neon-pink/40",
  },
  {
    id: "2",
    title: "Rising Stars",
    subtitle: "Meet the next generation of African artists",
    gradient: "from-neon-purple/40 via-neon-pink/40 to-neon-blue/40",
  },
  {
    id: "3",
    title: "Collaborate & Create",
    subtitle: "Connect with top producers worldwide",
    gradient: "from-neon-pink/40 via-neon-blue/40 to-neon-purple/40",
  },
];

const heroImages = [
  "https://picsum.photos/seed/hero1/800/400",
  "https://picsum.photos/seed/hero2/800/400",
  "https://picsum.photos/seed/hero3/800/400",
];

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative" data-testid="hero-carousel">
      <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, index) => (
            <div key={slide.id} className="flex-[0_0_100%] min-w-0">
              <div
                className={`relative h-48 bg-gradient-to-r ${slide.gradient} rounded-2xl overflow-hidden`}
              >
                <img 
                  src={heroImages[index]} 
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                
                <div className="relative h-full flex flex-col justify-end p-6 space-y-3">
                  <h2 className="text-3xl font-bold text-white drop-shadow-lg">
                    {slide.title}
                  </h2>
                  <p className="text-white/90 drop-shadow-md">
                    {slide.subtitle}
                  </p>
                  
                  <Button
                    variant="outline"
                    className="w-fit bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
                    onClick={() => {
                      slide.action?.();
                      console.log('Hero action:', slide.title);
                    }}
                    data-testid={`button-hero-${slide.id}`}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Explore Now
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={scrollPrev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-sm rounded-full p-2 hover-elevate"
        data-testid="button-prev"
      >
        <ChevronLeft className="w-5 h-5 text-white" />
      </button>

      <button
        onClick={scrollNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-sm rounded-full p-2 hover-elevate"
        data-testid="button-next"
      >
        <ChevronRight className="w-5 h-5 text-white" />
      </button>

      <div className="flex justify-center gap-2 mt-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`h-1.5 rounded-full transition-all ${
              index === selectedIndex
                ? "w-8 bg-neon-blue shadow-[0_0_8px_currentColor]"
                : "w-1.5 bg-white/30"
            }`}
            data-testid={`dot-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
