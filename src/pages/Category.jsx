import { useLoaderData, useParams } from "react-router-dom"
import { Trash2 } from 'lucide-react'
import getProductsbyCategoryName from "../services/productsdata"
import Productcard from "../components/productcard"
import Container from "../components/Container"

export default function Category(){
    const {categoryName} = useParams()
    const products = useLoaderData()

    return(
        <div className="mt-[50px]">
           <Container>
            <h1 className="text-black font-poppins text-[20px] leading-6">{categoryName}</h1>
                <div className="products-list mt-[20px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px]">
                    {products.length > 0 ? (
                        products.filter(Boolean).map((product) => <Productcard key={product.id} product={product}></Productcard>
                    ) ): <p>No Products</p>}
                </div>
            </Container>
        </div>
    )
}