// src/components/photo/PhotoGrid.jsx
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function PhotoGrid({ photos }) {
  const [index, setIndex] = useState(-1);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Masonry Layout với Tailwind */}
      <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
        {photos.map((src, i) => (
          <div 
            key={i} 
            className="break-inside-avoid cursor-pointer overflow-hidden rounded-lg group"
            onClick={() => setIndex(i)}
          >
            <img 
              src={src} 
              alt={`Gallery photo ${i}`} 
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={photos.map(src => ({ src }))}
      />
    </div>
  );
}