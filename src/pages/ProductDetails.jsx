import { useLoaderData, useNavigate } from "react-router-dom"
import Button from "../components/ui/Button"
import { Heart, Truck, RefreshCw } from 'lucide-react'
import Container from "../components/Container"
import { useEffect, useState } from "react"
import Specialheader from "../components/Specialheader"
import { getRelatedProducts } from "../services/productsdata"
import Productcard from "../components/productcard"
import { useDispatch } from "react-redux"
import {addToCart} from "../features/cart/cart"

export default function Productdetails() {
    const product = useLoaderData()
    const dispatch = useDispatch()
    const navigate = useNavigate() 
    const [selectedImage,setSelectedimage]=useState(product.images[0])
    const [relatedProducts, setRelatedProducts] = useState([])
    useEffect(()=>{
        getRelatedProducts(product.category, product.id).then((data)=>setRelatedProducts(data))
    },[])
    function handleImageClick(image){
        setSelectedimage(image)
    }

    function buyNow(product){
        dispatch(addToCart(product))
        navigate("/checkout")
    }

  return (
    <Container>
        <div className="product-details mt-[80px]">
        <div className="details flex gap-[70px]">

            {/* الصور */}
            <div className="thumbnails">
                {product.images.map((image, index) => (
                    <div className="=w-[170px] h-[138px]">
                        <img 
                        key={index} 
                        src={image} 
                        alt={`${product.title}`} 
                        className="w-[170px] h-[138px] object-contain rounded-md bg-gray-100 p-2 mb-4 cursor-pointer" 
                        onClick={()=>handleImageClick(image)}
                        /></div>
                ))}
            </div>
            <div className="images">
            <img src={selectedImage} alt={product.title} className="w-full object-contain rounded-md bg-gray-100 p-8" />
            </div>

            {/* التفاصيل */}
            <div className="text-details w-1/2">
            <h1 className="text-black font-semibold font-inter text-[24px] leading-6 tracking-[0.03em] mb-4">
                {product.title}
            </h1>

            {/* Stars */}

            <p className="text-black font-inter text-[24px] leading-6 mb-6">
                ${product.price}
            </p>

            <p className="text-black font-poppins text-[14px] leading-[21px] pb-6 border-b border-gray-200">
                {product.description}
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-4 my-[40px]">
                <Button text="Buy Now" isBtn onClick={()=>buyNow(product)} />
                <button className="w-[34px] h-[34px] border border-gray-300 rounded-md flex items-center justify-center cursor-pointer hover:bg-gray-100">
                <Heart size={18} />
                </button>
            </div>

            {/* Features */}
            <div className="rounded-sm border border-gray-300 divide-y divide-gray-300">
                <div className="flex items-center gap-4 px-4 py-6">
                <Truck size={40} />
                <div className="flex flex-col gap-1">
                    <h3 className="text-black font-poppins font-medium leading-6">Free Delivery</h3>
                    <p className="text-black font-poppins text-[12px] leading-[18px]">Enter your postal code for Delivery Availability</p>
                </div>
                </div>
                <div className="flex items-center gap-4 px-4 py-6">
                <RefreshCw size={40} />
                <div className="flex flex-col gap-1">
                    <h3 className="text-black font-poppins font-medium leading-6">Return Delivery</h3>
                    <p className="text-black font-poppins text-[12px] leading-[18px]">Free 30 Days Delivery Returns. Details</p>
                </div>
                </div>
            </div>

            </div>
        </div>
        <div className="related-products mt-[80px]">
            <Specialheader tag="Related Item"/>
            <div className="productslist">
                <ul className="grid grid-cols-1 md:grid:cols:3 lg:grid-cols-4">
                    {relatedProducts.map((product)=><Productcard key={product.id} product={product}></Productcard>)}
                </ul>
            </div>
        </div>
        </div>
    </Container>
  )
}