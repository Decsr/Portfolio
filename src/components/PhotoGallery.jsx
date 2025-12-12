import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function PhotoGallery({ images }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <>
      {/* Lưới ảnh hiển thị thumbnail */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <div key={i} onClick={() => { setIndex(i); setOpen(true); }} className="cursor-pointer overflow-hidden rounded-lg">
            <img 
              src={img.src} 
              alt={img.alt} 
              className="hover:scale-105 transition-transform duration-300 object-cover w-full h-64" 
              loading="lazy" 
            />
          </div>
        ))}
      </div>

      {/* Lightbox xem ảnh full màn hình */}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={images}
      />
    </>
  );
}