import { NavLink } from "react-router-dom";
import Container from "../Container";

export default function PromoGrid() {
  return (
    <Container>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-[60px]">

 
      <div className="relative rounded-md overflow-hidden">
        <img src="ps5.png" alt="PlayStation 5" className="w-full h-full object-cover" />
        <div className="absolute bottom-8 left-8">
          <h2 className="text-white font-inter font-semibold text-[24px] mb-2">PlayStation 5</h2>
          <p className="text-white font-poppins text-[14px] mb-4">Black and White version of the PS5 coming out on sale.</p>
          <NavLink to="/ps5" className="text-white font-poppins font-semibold border-b border-white pb-1">Shop Now</NavLink>
        </div>
      </div>


      <div className="grid grid-rows-2 gap-4">


        <div className="relative rounded-md overflow-hidden">
          <img src="/women.png" alt="men's Collections" className="w-full h-full object-cover" />
          <div className="absolute bottom-8 left-8">
            <h2 className="text-white font-inter font-semibold text-[24px] mb-2">men's Collections</h2>
            <p className="text-white font-poppins text-[14px] mb-4">Featured mens collections that give you another vibe.</p>
            <NavLink to="category/mens-shirts" className="text-white font-poppins font-semibold border-b border-white pb-1">Shop Now</NavLink>
          </div>
        </div>

        {/* Speakers & Perfume - صغيرتين جنب بعض */}
        <div className="grid grid-cols-2 gap-4">
          <div className="relative rounded-md overflow-hidden">
            <img src="amazon.png" alt="Speakers" className="w-full h-full object-cover" />
            <div className="absolute bottom-6 left-6">
              <h2 className="text-white font-inter font-semibold text-[20px] mb-1">Speakers</h2>
              <p className="text-white font-poppins text-[12px] mb-3">Amazon wireless speakers</p>
              <NavLink to="products/99" className="text-white font-poppins font-semibold border-b border-white pb-1 text-sm">Shop Now</NavLink>
            </div>
          </div>
          <div className="relative rounded-md overflow-hidden">
            <img src="perfume.png" alt="Perfume" className="w-full h-full object-cover" />
            <div className="absolute bottom-6 left-6">
              <h2 className="text-white font-inter font-semibold text-[20px] mb-1">Perfume</h2>
              <p className="text-white font-poppins text-[12px] mb-3">GUCCI INTENSE OUD EDP</p>
              <NavLink to="products/10" className="text-white font-poppins font-semibold border-b border-white pb-1 text-sm">Shop Now</NavLink>
            </div>
          </div>
        </div>

      </div>
    </div>
    </Container>
  )
}