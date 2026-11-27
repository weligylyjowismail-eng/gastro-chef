import React from 'react'
import { nahar1 } from '../assets'

type GastroChefSectionProps = {
  bistroImage?: string
  chefImage?: string
  venueImage?: string
  onReserveClick?: () => void
  onEventRequestClick?: () => void
}

function GastroChefSection({
  bistroImage = '',
  chefImage = nahar1,
  venueImage = '',
  onReserveClick,
  onEventRequestClick,
}: GastroChefSectionProps) {
  return (
    <section className='w-full bg-white text-black'>
      <div className='mx-auto max-w-6xl px-4 py-8 sm:px-6 md:px-12 md:py-14'>
        <div className='grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-10'>
          <div>
            <h2 className='font-serif text-2xl font-bold leading-tight sm:text-3xl md:text-4xl'>
              ГАСТРО - БИСТРО
            </h2>

            <p className='mt-4 text-xs leading-relaxed text-gray-800 sm:text-sm md:text-base'>
              Сочетающее в себе фишки израильской, европейской и азиатской кухни, в уютном лофт
              пространстве, где Вас всегда ждут на завтрак, сытный обед или легкий ужин. А так же
              площадка с безграничными возможностями и организации камерных мероприятий и семейных
              застолий!
            </p>

            <div className='mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3'>
              <button
                type='button'
                onClick={onReserveClick}
                className='w-full border border-black bg-white px-5 py-2.5 font-serif text-xs font-bold text-black transition-colors hover:bg-black hover:text-white cursor-pointer sm:w-auto'
              >
                Резерв стола
              </button>

              <button
                type='button'
                onClick={onEventRequestClick}
                className='w-full border border-black bg-white px-5 py-2.5 font-serif text-xs font-bold text-black transition-colors hover:bg-black hover:text-white cursor-pointer sm:w-auto'
              >
                Заявка на мероприятие
              </button>
            </div>
          </div>
          <div className='h-56 w-full overflow-hidden rounded-sm sm:h-64 md:h-80'>
            {bistroImage ? (
              <img
                src={bistroImage}
                alt='Гастро-бистро'
                className='h-full w-full object-cover'
              />
            ) : (
              <div className='flex h-full w-full items-center justify-center text-xs text-gray-400'>
                bistroImage bekleniyor
              </div>
            )}
          </div>
        </div>
        <div className='mt-12 grid grid-cols-1 items-center gap-6 md:mt-16 md:grid-cols-2 md:gap-10'>
          <div className='flex justify-center md:order-2'>
            <div className='h-64 w-56 overflow-hidden rounded-sm sm:h-72 sm:w-64 md:h-80 md:w-72'>
              {chefImage ? (
                <img
                  src={chefImage}
                  alt='Шеф-повар Сергей Громов'
                  className='h-full w-full object-cover object-top'
                />
              ) : (
                <div className='flex h-full w-full items-center justify-center text-xs text-gray-400'>
                  chefImage bekleniyor
                </div>
              )}
            </div>
          </div>

          <div className='md:order-1'>
            <h2 className='font-serif text-2xl font-bold leading-tight sm:text-3xl md:text-4xl'>
              Шеф-повар
              <span className='block'>Сергей Громов</span>
            </h2>

            <p className='mt-4 text-xs leading-relaxed text-gray-800 sm:text-sm md:text-base'>
              Известный шеф-повар по проектам «Caviar Bar 35.8» и «Match Up». Теперь приглашает Вас
              попробовать наше осеннее меню, которое идеально подойдет для любителей совмещать
              традиционные блюда различных кухонь мира.
            </p>
          </div>
        </div>
      </div>
      <div className='h-56 w-full overflow-hidden bg-gray-200 sm:h-72 md:h-96'>
        {venueImage ? (
          <img
            src={venueImage}
            alt='Площадка ресторана'
            className='h-full w-full object-cover'
          />
        ) : (
          <div className='flex h-full w-full items-center justify-center text-xs text-gray-500'>
            venueImage bekleniyor
          </div>
        )}
      </div>
    </section>
  )
}

export default GastroChefSection