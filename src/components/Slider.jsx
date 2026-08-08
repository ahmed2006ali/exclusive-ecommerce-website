import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import 'swiper/css'
import Productcard from './productcard'

export default function FlashSales({ products }) {
  const prevRef = useRef(null)
  const nextRef = useRef(null)
  const [isBeginning, setIsBeginning] = useState(true)
  const [isEnd, setIsEnd] = useState(false)

  return (
    <div>
      {/* الأسهم */}
      <div className="flex justify-end gap-2 mb-4">
        <button
          ref={prevRef}
          className={`w-[46px] h-[46px] rounded-full flex items-center justify-center transition
            ${isBeginning ? 'bg-gray-100 opacity-40 cursor-not-allowed' : 'bg-gray-100 hover:bg-gray-200 cursor-pointer'}`}
        >
          <ChevronLeft size={20} />
        </button>
        <button
          ref={nextRef}
          className={`w-[46px] h-[46px] rounded-full flex items-center justify-center transition
            ${isEnd ? 'bg-gray-100 opacity-40 cursor-not-allowed' : 'bg-gray-100 hover:bg-gray-200 cursor-pointer'}`}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* السلايدر */}
      <Swiper
        modules={[Navigation]}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current
          swiper.params.navigation.nextEl = nextRef.current
        }}
        onSlideChange={(swiper) => {
          setIsBeginning(swiper.isBeginning)
          setIsEnd(swiper.isEnd)
        }}
        spaceBetween={30}
        breakpoints={{
          0:    { slidesPerView: 1 },
          640:  { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {products.map(product => (
          <SwiperSlide key={product.id}>
            <Productcard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}