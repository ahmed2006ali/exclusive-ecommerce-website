"use client"
import { useEffect, useState } from "react";
import { getBestSellingProducts } from "../../services/productsdata";
import Container from "../ui/Container";
import Productcard from "../custom/productcard";
import Specialheader from "../custom/Specialheader";
import Button from "../ui/Button";

export default function Bestselling() {
  const [products, setProducts] = useState([])
  
  useEffect(() => {
    getBestSellingProducts().then((data) => setProducts(data))
  }, [])

  return (
    <div className="best-products mt-[60px]">
      <Container>
        <Specialheader tag="This Month" title="Best Selling Products">
          <Button path="/products/best-selling" text="View All"/>
        </Specialheader>

        <div className="products-list mt-[60px]">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-[30px]">
            {products.map((product) => (
              <Productcard key={product.id} product={product} showheart/>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  )
}