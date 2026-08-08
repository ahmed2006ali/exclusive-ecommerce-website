// Flashsales.jsx
import { useEffect, useState, useRef } from "react"
import { getFlashSalesProducts } from "../../services/productsdata"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import 'swiper/css'
import Container from "../Container"
import Specialheader from "../Specialheader"
import Productcard from "../productcard"
import { NavLink } from "react-router-dom"
import Button from "../ui/Button"

export default function Flashsales() {
  const [products, setProducts] = useState([])
  const prevRef = useRef(null)
  const nextRef = useRef(null)
  const [isBeginning, setIsBeginning] = useState(true)
  const [isEnd, setIsEnd] = useState(false)

 useEffect(() => {
  getFlashSalesProducts().then((data) => {
    setProducts(data.filter(Boolean)) 
  })
}, [])

  return (
    <Container>
      <div className="mt-[60px]">
        <Specialheader tag="Today's" title="Flash Sales">
          <div className="flex gap-2">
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
        </Specialheader>

        <div className="mt-[40px]">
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
              1024: { slidesPerView: 4 },
              1280: { slidesPerView: 4 },
            }}
          >
            {products.filter(Boolean).map(product => (
              <SwiperSlide key={product.id}>
                <Productcard product={product} showheart/>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="flex justify-center mt-[40px]">
          <Button path='products' text="View All Products" />
        </div>      
      </div>
    </Container>
  )
}