import { hero_image } from '../assets'

function Hero() {
  return (
    <div className='w-full h-[260px] sm:h-[360px] md:h-[520px] lg:h-[760px] overflow-hidden'>
      <img src={hero_image} className='h-full w-full object-cover' alt='Ресторан' />
    </div>
  )
}

export default Hero