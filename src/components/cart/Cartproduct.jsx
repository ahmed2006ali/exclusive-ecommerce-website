export default function Cartproduct({product}){
    return(
        <div className="cart-product flex items-center gap-[284px]">
            <div className="details flex items-center">
                <img src={product.thumbnail} alt={product.title} />
                <h2 className="text-black font-popins leading-6">{product.title}</h2>
            </div>
            <p className="price text-black font-popins leading-6">{product.price}</p>
            <button>Quantity</button>
            <p className="price text-black font-popins leading-6">{Number(product.price)}</p>
        </div>
    )
}