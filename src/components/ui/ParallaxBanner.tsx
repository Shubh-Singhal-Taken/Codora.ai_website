import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface ParallaxBannerProps {
  imageSrc: string;
  alt: string;
  className?: string;
  height?: string;
  speed?: number;
  overlayOpacity?: number;
  children?: React.ReactNode;
}

const ParallaxBanner = ({
  imageSrc,
  alt,
  className,
  height = "h-[400px]",
  speed = -0.3,
  overlayOpacity = 0.2,
  children,
}: ParallaxBannerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let rafId = 0;
    const mq = window.matchMedia("(max-width: 767px)");

    const handleScroll = () => {
      if (!containerRef.current || !imageRef.current) return;

      // Disable parallax on mobile to prevent jitter from address bar resizing
      if (mq.matches) {
        imageRef.current.style.transform = "translateY(0px)";
        return;
      }

      const rect = containerRef.current.getBoundingClientRect();
      const vh = window.innerHeight;

      // Check if in view
      const inView = rect.top < vh && rect.bottom > 0;
      if (!inView) return;

      // Calculate parallax offset
      // When element is in center of viewport, offset should be 0
      const center = vh / 2;
      const elementCenter = rect.top + rect.height / 2;
      const distance = elementCenter - center;
      const offset = distance * speed;

      imageRef.current.style.transform = `translateY(${offset}px)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    
    // Initial calculation
    rafId = requestAnimationFrame(handleScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full overflow-hidden", height, className)}
    >
      <img
        ref={imageRef}
        src={imageSrc}
        alt={alt}
        className="absolute inset-0 w-full h-[140%] -top-[20%] object-cover will-change-transform"
        style={{ transform: "translateY(0px)" }}
      />
      
      {/* Overlay gradient for text readability */}
      <div 
        className="absolute inset-0 bg-black transition-opacity"
        style={{ opacity: overlayOpacity }}
      />
      
      {/* Content */}
      {children && (
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          {children}
        </div>
      )}
    </div>
  );
};

export default ParallaxBanner;
