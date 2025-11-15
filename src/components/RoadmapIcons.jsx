import React from "react";

export default function RoadmapIcon({
  icon,      
  bgGradient, 
  img,        
  size = "size-20", 
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <div
        className={`
          ${size} md:size-28 lg:size-40 rounded-full 
          ${bgGradient || "bg-gradient-to-b from-orange-600 via-orange-300 to-orange-200"}
          flex items-center justify-center shadow-lg transition-transform duration-300
        `}
      >
        {img ? (
          <img
            src={img}
            alt="icon"
            className="w-10 h-10 md:w-14 md:h-14 lg:w-20 lg:h-20 object-contain"
          />
        ) : (
          <i className={`${icon} text-4xl md:text-5xl lg:text-6xl text-black`} aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
