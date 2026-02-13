import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import img1 from "@/assets/img1.jpeg";

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  
  // TEMPORARY: Using placeholder - REPLACE with your actual video URL:
  const videoUrl = "/videos/hero-video.mp4"; // Update this path after downloading from Synthesia

  // Video loading and error handling
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedData = () => {
      setVideoLoaded(true);
      video.play().catch(() => {
        // Autoplay failed, but video is loaded
        setVideoLoaded(true);
      });
    };

    const handleError = () => {
      setVideoError(true);
      setVideoLoaded(false);
    };

    const handleCanPlay = () => {
      video.play().catch(() => {
        // Autoplay may be blocked, but video can play
      });
    };

    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("error", handleError);
    video.addEventListener("canplay", handleCanPlay);

    // Try to load the video
    video.load();

    return () => {
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("error", handleError);
      video.removeEventListener("canplay", handleCanPlay);
    };
  }, []);

  // Subtle parallax effect for video
  useEffect(() => {
    let rafId = 0;
    const mq = window.matchMedia("(max-width: 767px)");

    const handleScroll = () => {
      if (!videoRef.current || !sectionRef.current || !videoLoaded) return;

      if (mq.matches) {
        videoRef.current.style.setProperty("--parallax-y", "0px");
        return;
      }

      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;

      const inView = rect.top < vh && rect.bottom > 0;
      if (!inView) {
        return;
      }

      const center = vh / 2;
      const heroCenter = rect.top + rect.height / 2;
      const distance = heroCenter - center;
      const speed = -0.2; // Slower parallax for smoother effect
      const offset = distance * speed;

      videoRef.current.style.setProperty("--parallax-y", `${offset}px`);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener?.("change", onScroll);
    window.addEventListener("resize", onScroll);

    rafId = requestAnimationFrame(handleScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener?.("change", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [videoLoaded]);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Video Background Container */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Background Video */}
        {!videoError && (
          <video
            ref={videoRef}
            className={`absolute inset-0 w-full h-full object-cover hero-video-bg ${videoLoaded ? "opacity-40" : "opacity-0"
              }`}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            style={{
              ["--parallax-y" as any]: "0px",
              transform: "translateY(var(--parallax-y)) scale(var(--video-scale, 1))",
              transition: "opacity 1.5s ease-in-out"
            }}
          >
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}

        {/* Fallback Static Background */}
        <img
          src={img1}
          alt="Hero Background Fallback"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${videoLoaded && !videoError ? "opacity-0" : "opacity-100"
            }`}
        />

        {/* Subtle Overlay for Text Readability */}
        <div className="absolute inset-0 bg-black/30 z-10" />
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6 pt-20">
        <div className="space-y-8 animate-slide-up">


          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight drop-shadow-sm">
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Codora AI
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl lg:text-3xl max-w-3xl mx-auto leading-relaxed text-muted-foreground">
            Where Engineers Infuse
            <span className="text-secondary font-semibold"> Code with Aura </span>
            for Effortless Agents.
          </h2>

          <p className="text-lg max-w-2xl mx-auto font-medium text-slate-300">
            Deploy cutting-edge AI agents tailored to your needs. Scale your operations,
            automate workflows, and unlock unprecedented insights with Codora AI.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button variant="hero" size="xl" className="group shadow-lg shadow-primary/20">
              Explore Solutions
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="glass" size="xl" className="bg-white/80 hover:bg-white/80 border-primary/10">
              Contact Us
            </Button>
          </div>

          <div className="pt-12 text-sm text-slate-500 font-medium">
            <p>Trusted by enterprise clients worldwide</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
    </section>
  );
};

export default HeroSection;
