import { useState, useEffect } from "react";

import hero1 from "../../assets/hero1.jpg";
import hero2 from "../../assets/hero2.jpg";
import hero3 from "../../assets/hero3.jpg";
import hero4 from "../../assets/hero4.jpg";
import hero5 from "../../assets/hero5.jpg";
import hero6 from "../../assets/hero6.jpg";

const images = [hero1, hero2, hero3, hero4, hero5, hero6];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Product ${index + 1}`}
          className={`
            absolute inset-0 w-full h-full object-cover
            transition-opacity duration-500
            ${index === current ? "opacity-100" : "opacity-0"}
          `}
        />
      ))}

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`
              h-2 rounded-full transition-all duration-300
              ${index === current ? "bg-amber-500 w-4" : "bg-white/60 w-2"}
            `}
          />
        ))}
      </div>
    </div>
  );
}