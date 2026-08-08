import Cartheading from "./Cartheading";
import { useSelector } from "react-redux";
import { selectCartItems } from "../../features/cart/cart";
import Cartproduct from "./Cartproduct";
import Cartoperations from "./Cartoperations";
import Carttotal from "./Carttotal";

export default function Cartdeatils(){

const items = useSelector(selectCartItems)

    return(
        <div className="cart mt-[60px] flex flex-col gap-20">
            <div className="details flex flex-col gap-10">
                <Cartheading/>
                <ul className="item-list">
                    {items.map((item)=><Cartproduct key={item.id} product={item}/>)}
                </ul>
            </div>
            <div className="operations flex gap-[173px] item-center">
                <Cartoperations/>
                <Carttotal/>
            </div>
            
        </div>
    )
}