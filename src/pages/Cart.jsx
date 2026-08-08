import Container from "../components/Container";
import { useSelector } from "react-redux";
import { selectCartCount } from "../features/cart/cart";
import Button from "../components/ui/Button";
import Cartdeatils from "../components/cart/Cartdetails";
import CartTable from "../components/cart/CartTable";
import Coupon from "../components/cart/Coupon";
import Carttotal from "../components/cart/Carttotal";

export default function Cart(){
const counter = useSelector(selectCartCount)
const emptyCard =<><div className="text text-center flex flex-col gap-10 mb-20 pt-[140px] justify-center">
                <h1 className="font-inter text-center font-medium text-black text-[110px] tracking-[0.03em] leading-[115px]">Oops...Empty</h1>
                <p className="text font-poppins leading-6">Your Cart Is Empty ... You Can Visit Products.</p>
            </div>
            <div className="flex justify-center">
                <Button text="Start Shopping" path="/products"/>
</div></>
const notEmptyCard =(<>
<CartTable />
                    <div className="flex justify-between">
                        <Coupon />
                        <Carttotal />
                    </div></>)
    return(
            <Container>
                 <div className="mt-[80px] flex flex-col gap-[80px]">
                    {counter===0 && emptyCard}
                    {counter !==0 && notEmptyCard}

                </div>
            </Container>
            )
}

