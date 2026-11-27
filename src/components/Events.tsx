import React, { useState } from 'react'

const EVENT_ITEMS = [
  'День рождения',
  'Мастер - классы',
  'Vip закрытие',
  'Бизнес завтрак',
  'Корпоратив',
  'Девичник/ мальчишник',
  'Детский праздник',
  'Свадьба',
]

const STATS = [
  { value: '45', label: 'Вместимость до 45 человек' },
  { value: '7/24', label: 'Можно шуметь без ограничения' },
  { value: '6', label: 'Всего 6 минут от метро' },
  { value: 'P', label: 'Парковка на территории' },
]

function CheckIcon() {
  return (
    <span className='mr-2.5 mt-0.5 shrink-0'>
      <svg width='16' height='12' viewBox='0 0 16 12' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <path
          d='M4.56247 8.5964C5.04356 9.09807 5.82355 9.09807 6.30465 8.5964L14.2478 0.313493C14.6486 -0.104498 15.2986 -0.104498 15.6994 0.313493C16.1002 0.731487 16.1002 1.40917 15.6994 1.82717L6.30465 11.6238C5.82355 12.1254 5.04356 12.1254 4.56247 11.6238L0.300633 7.17964C-0.100211 6.76164 -0.100211 6.08394 0.300635 5.66596C0.701479 5.24797 1.35138 5.24797 1.75223 5.66596L4.56247 8.5964Z'
          fillRule='evenodd'
          clipRule='evenodd'
          fill='#F4512D'
        />
      </svg>
    </span>
  )
}

function Events() {
  const [activeDot, setActiveDot] = useState(0)

  return (
    <div className='mx-auto w-full max-w-6xl bg-white px-4 py-8 sm:px-6 md:px-12 md:py-12'>
      <div className='flex items-center justify-center gap-4'>
        {[0, 1, 2].map((dot) => (
          <button
            key={dot}
            type='button'
            onClick={() => setActiveDot(dot)}
            aria-label={`Слайд ${dot + 1}`}
            className='cursor-pointer'
          >
            <svg width='12' height='12' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'>
              <circle cx='6' cy='6' r='6' fill={activeDot === dot ? 'black' : '#C4C4C4'} />
            </svg>
          </button>
        ))}
      </div>

      <div className='mt-8 flex flex-col items-center justify-center md:mt-14'>
        <h1 className='text-center text-2xl font-bold leading-tight sm:text-3xl md:text-5xl'>
          Лучшие мероприятия твоего города
        </h1>
        <p className='mt-5 mb-8 max-w-[940px] text-center text-sm leading-relaxed text-gray-800 sm:text-base md:mt-8 md:mb-12 md:text-[22px] md:leading-[135%]'>
          Стильный кирпич, высокие потолки, теплый уютный свет и обилие зелени. Мы понравимся Вам своей непринужденной атмосферой и гибкостью в подходе к организации праздника. Индивидуально разработанное меню, отвечающее всем Вашим предпочтениям, организация всех тонкостей на высоком уровне, профессиональный подход в решении каждого вопроса с миссией сделать Ваш праздник незабываемым.
        </p>
      </div>

      <div className='mb-10 grid grid-cols-2 gap-x-3 gap-y-3 md:mb-16 md:grid-cols-4 md:gap-6'>
        {EVENT_ITEMS.map((item) => (
          <div key={item} className='flex items-start text-xs leading-snug sm:items-center sm:text-sm md:text-base'>
            <CheckIcon />
            <p className='break-words'>{item}</p>
          </div>
        ))}
      </div>

      <div className='mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-6'>
        {STATS.map((stat) => (
          <div key={stat.label} className='flex flex-col items-center justify-start text-center'>
            <span className='text-4xl font-bold leading-none text-[#F4512D] sm:text-5xl md:text-7xl lg:text-[96px]'>
              {stat.value}
            </span>
            <p className='mt-2.5 max-w-[155px] text-xs leading-snug text-gray-800 sm:text-sm'>
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Events