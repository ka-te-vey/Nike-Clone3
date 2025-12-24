import React from 'react'
import Vdo from "../../src/assets/WHY DO IT_ _ NIKE.mp4";

export default function HeroSection() {
  return (
    <div className='max-w-full'>
      <video 
        src={Vdo} 
        autoPlay 
        loop 
        muted 
        playsInline
        controlsList="nodownload"
        disablePictureInPicture
        className='w-full h-175 object-cover'
        onContextMenu={(e) => e.preventDefault()}
      />
    </div>
  )
}