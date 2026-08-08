import { useLoaderData } from "react-router-dom"
import Container from "../components/Container"
import Productcard from "../components/productcard"

export default function Products(){
    const products = useLoaderData()
    return(
        <Container>
            <h1 className="text-center mt-[60px] font-poppins font-semibold text-sm  
        md:text-lg lg:text-2xl">Store</h1>
        <ul className="products-list grid grid-cols:1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-[30px]">
            {products.filter(Boolean).map((product) => <Productcard key={product.id} product={product} showheart />)}
        </ul>
        </Container>
    )
}