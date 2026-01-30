import { useEffect, useState, useRef } from "react";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  decimals?: number;
}

const AnimatedCounter = ({ 
  end, 
  duration = 2000, 
  suffix = "", 
  decimals = 0,
}: AnimatedCounterProps) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime: number | null = null;
          const startValue = 0;

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            
            // Ease-out expo function for "real analytics" feel
            const easeOut = (x: number): number => {
              return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
            };

            const currentCount = startValue + (end - startValue) * easeOut(percentage);
            setCount(currentCount);

            if (progress < duration) {
              requestAnimationFrame(animate);
            } else {
              setCount(end);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.2 } // Start when 20% visible
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [end, duration]);

  // Format the number
  const formattedCount = count.toFixed(decimals);
  
  // Apply separator if needed (simple implementation)
  // For this specific task, we mainly need the decimal and suffix support.
  
  return (
    <span ref={elementRef} className="tabular-nums tracking-tight">
      {formattedCount}{suffix}
    </span>
  );
};

export default AnimatedCounter;
