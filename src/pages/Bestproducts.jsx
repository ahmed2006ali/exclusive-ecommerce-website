import { useState } from "react"
import { useEffect } from "react"
import { getAllBestSellingProducts } from "../services/productsdata"
import Container from "../components/Container" 
import Productcard from "../components/productcard"

export default function Bestproducts(){
    const [products,setProducts]=useState([])
    useEffect(()=>{
        getAllBestSellingProducts().then((data)=>setProducts(data))
    },[])

    return(
        <div className="best-products mt-[40px] mb-[40px]">
            <Container>
                <h1 className="font-inter font-medium text-[36px] leading-[30px] tracking-[0.04em] text-black">Best Products</h1>
                <div >
                    <ul className="products-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                        {products.filter(Boolean).map((product) => (
                            <Productcard key={product.id} product={product}></Productcard>
                        ))}
                    </ul>
                </div>
            </Container>
        </div>
    )
}