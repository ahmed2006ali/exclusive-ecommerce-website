"use client";
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const slides = [
  { id: 1, image: "hero01.png" },
  { id: 6, image: "hero06.png" },
  { id: 4, image: "hero04.png" },
  { id: 2, image: "hero02.png" },
  { id: 3, image: "hero03.png" },
  { id: 5, image: "hero05.png" },
  { id: 8, image: "hero08.png" },
  { id: 9, image: "hero09.png" },
]

export default function HeroSlider() {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 3000 }}
      pagination={{ clickable: true }}
      loop={true}
      className='w-[892px] h-[344px]'
    >
      {slides.map(slide => (
        <SwiperSlide key={slide.id}>
          <div className="relative">
            <img src={slide.image} alt="" className="w-full" />
            <button className="absolute cursor-pointer bottom-8 left-8  text-white border-b border-b-amber-50 ">
              Shop Now
            </button>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}