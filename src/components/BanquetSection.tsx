import { useEffect, useState } from 'react'

const IMAGES = {
  hero: '',
}

const LINKS = {
  menuPdf: '#',
  booking: '#',
  mapAddress: 'Ашхабад, Туркменистан',
}

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      className='h-5 w-5 sm:h-6 sm:w-6'
    >
      <path d={d} />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg viewBox='0 0 24 24' fill='currentColor' className='h-3 w-3 shrink-0'>
      <path d='M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01z' />
    </svg>
  )
}

const SERVICES = [
  { title: 'Организация', icon: 'M9 6h11M9 12h11M9 18h11M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2' },
  { title: 'Еда, напитки', icon: 'M4 3v7a2 2 0 0 0 2 2v9M8 3v7M6 3v7M16 3c-2 2-2 6 0 8v10' },
  { title: 'Декорации', icon: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z' },
  { title: 'Живая музыка, DJ, кавер группы', icon: 'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z' },
  { title: 'Ведущие', icon: 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3M8 22h8' },
  { title: 'Фотографы и тд.', icon: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z' },
]

const REVIEWS = [
  {
    name: 'Иващенко Даниил',
    avatar: '',
    rating: 5,
    text: 'Lorem ipsum dolor sit amet, sectetur adipiscing elit. Integer commodo risus turpis eu convallis. Curabitur vitae diat eros. Donec vel odio leo. Suspendisse potenti.',
  },
  {
    name: 'Иващенко Даниил',
    avatar: '',
    rating: 5,
    text: 'Lorem ipsum dolor sit amet, sectetur adipiscing elit. Integer commodo risus turpis eu convallis. Curabitur vitae diat eros. Donec vel odio leo. Suspendisse potenti.',
  },
  {
    name: 'Иващенко Даниил',
    avatar: '',
    rating: 5,
    text: 'Lorem ipsum dolor sit amet, sectetur adipiscing elit. Integer commodo risus turpis eu convallis. Curabitur vitae diat eros. Donec vel odio leo. Suspendisse potenti.',
  },
]

function BanquetSection() {
  const [perView, setPerView] = useState(1)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const update = () => setPerView(window.innerWidth >= 768 ? 2 : 1)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxIndex = Math.max(0, REVIEWS.length - perView)
  const current = Math.min(index, maxIndex)

  return (
    <section className='w-full bg-white'>
      {/* Üst Görsel Alanı */}
      <div className='relative h-[260px] w-full overflow-hidden bg-gray-800 sm:h-[340px] md:h-96'>
        {IMAGES.hero && <img src={IMAGES.hero} alt='Банкетный зал' className='h-full w-full object-cover' />}
        <div className='absolute inset-0 bg-black/35' />
        <div className='absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-white'>
          <span className='flex h-8 w-5 justify-center rounded-full border border-white pt-1.5'>
            <span className='h-2 w-0.5 rounded bg-white' />
          </span>
          <span className='text-xs font-medium tracking-wide'>Листайте далее</span>
        </div>
      </div>
      <div className='mx-auto max-w-3xl px-4 py-8 text-center sm:px-6 md:py-10'>
        <a
          href={LINKS.menuPdf}
          target='_blank'
          rel='noreferrer'
          className='inline-block border-b border-black pb-0.5 font-serif text-xs font-bold text-black transition-opacity hover:opacity-75 sm:text-sm'
        >
          Посмотреть банкетное меню PDF
        </a>

        <h2 className='mt-6 font-serif text-2xl font-bold leading-snug text-black sm:text-3xl'>
          Поможем провести мероприятие под ключ
        </h2>

        {/* 2 Sütun Mobil Hizmet Kartları */}
        <div className='mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3'>
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className='flex flex-col items-center justify-start gap-3 rounded-sm border border-gray-100 bg-white px-3 py-5 shadow-sm'
            >
              <span className='flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F4512D] text-white'>
                <Icon d={service.icon} />
              </span>
              <span className='font-mono text-xs leading-snug text-gray-900 sm:text-sm'>
                {service.title}
              </span>
            </div>
          ))}
        </div>
        <h2 className='mt-10 font-serif text-2xl font-bold text-black sm:text-3xl'>Отзывы</h2>

        <div className='mt-5 overflow-hidden'>
          <div
            className='flex transition-transform duration-300 ease-out'
            style={{ transform: `translateX(-${current * (100 / perView)}%)` }}
          >
            {REVIEWS.map((review, i) => (
              <div key={i} className='shrink-0 px-1.5' style={{ width: `${100 / perView}%` }}>
                <div className='h-full rounded-sm border border-gray-100 bg-white p-4 text-left shadow-sm'>
                  <div className='flex items-center gap-2.5'>
                    {review.avatar ? (
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className='h-10 w-10 shrink-0 rounded-full object-cover'
                      />
                    ) : (
                      <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-200 font-serif text-sm font-bold text-gray-800'>
                        {review.name.charAt(0)}
                      </span>
                    )}
                    <div className='min-w-0 flex-1'>
                      <p className='truncate font-serif text-sm font-bold text-black'>
                        {review.name}
                      </p>
                      <div className='mt-0.5 flex gap-0.5 text-[#F4512D]'>
                        {Array.from({ length: review.rating }).map((_, s) => (
                          <StarIcon key={s} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className='mt-3 font-mono text-xs leading-relaxed text-gray-700'>
                    {review.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className='mt-4 flex justify-center gap-2'>
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type='button'
              onClick={() => setIndex(i)}
              aria-label={`Отзыв ${i + 1}`}
              className={`h-2 w-2 rounded-full transition-colors cursor-pointer ${
                i === current ? 'bg-black' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
        <a
          href={LINKS.booking}
          className='mt-7 inline-flex w-full items-center justify-center border border-black px-6 py-3 font-serif text-xs font-bold tracking-wide text-black transition-colors hover:bg-black hover:text-white sm:w-auto sm:text-sm'
        >
          Забронировать мероприятие
        </a>
      </div>
      <iframe
        title='Карта'
        src={`https://www.google.com/maps?q=${encodeURIComponent(LINKS.mapAddress)}&output=embed`}
        loading='lazy'
        className='mt-4 h-72 w-full border-0 sm:h-80 md:h-96'
      />
    </section>
  )
}

export default BanquetSection