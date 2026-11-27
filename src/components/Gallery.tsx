import React from 'react'
import { Gallery_image } from '../assets'

function Gallery() {
  return (
    <div className='relative h-[280px] w-full overflow-hidden sm:h-[380px] md:h-[560px] lg:h-[780px]'>
      <img src={Gallery_image} className='h-full w-full object-cover' alt='Галерея' />

      <div className='pointer-events-none absolute inset-0 bg-[#2C0D00]/40' />

      <span className='absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer flex-col items-center text-white md:bottom-8'>
        <svg width='28' height='44' viewBox='0 0 32 50' fill='none' xmlns='http://www.w3.org/2000/svg'>
          <path d='M16 1C24.2843 1 31 7.71573 31 16V34C31 42.2843 24.2843 49 16 49C7.71573 49 1 42.2843 1 34V16C1 7.71573 7.71573 1 16 1Z' strokeWidth='2' stroke='white' />
          <rect x='15' y='32' width='2' height='9' rx='1' fill='white' />
        </svg>
        <span className='mt-1.5 text-sm font-bold leading-none text-white md:mt-2 md:text-[18px]'>
          Листайте далее
        </span>
      </span>
    </div>
  )
}

export default Gallery