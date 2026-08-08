export default function CheckoutProduct({product}){
    const subtotal = product.price * product.quantity;
    return(
        <div className="product w-[425px] h-[54px] flex items-center justify-between">
            <div className="details flex items-center gap-6">
                <div className="w-[54px] h-[54px] ">
                    <img src={product.thumbnail} alt={product.title} className="w-full h-full"/>
                </div>
                <p className="title text-black font-poppins leading-6">{product.title}</p>
            </div>
            <div className="price">
                <p className="title text-black font-poppins leading-6">${subtotal.toFixed(2)}</p>
            </div>
        </div>
    )
}