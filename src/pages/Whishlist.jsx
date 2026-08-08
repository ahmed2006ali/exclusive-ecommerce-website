    import Specialheader from "../components/Specialheader";
    import Container from "../components/Container";
    import Whishlistbutton from "../components/ui/WhishlistButton";
    import{removeFromWhishlist,selectItems} from "../features/wishlist/wishlist"
    import {addToCart} from "../features/cart/cart"
    import { useDispatch, useSelector } from "react-redux";
    import Productcard from "../components/productcard"
import Button from "../components/ui/Button";
    export default function Whishlist(){
        const dispatch = useDispatch()
        const whislistItems = useSelector(selectItems)
        function addAllTocart(items){
            items.forEach((item)=>(
                handleoperations(item)
            ))
        } 
        function handleoperations(item){
            dispatch(addToCart(item))
            dispatch(removeFromWhishlist(item.id))
        }
        function handleRemoveFromWhishlist(id){
            dispatch(removeFromWhishlist(id))
        }

        const emptyWhishlist = (
            <Container>
                        <div className="text text-center flex flex-col gap-10 mb-20 pt-[140px] justify-center">
                            <h1 className="font-inter text-center font-medium text-black text-[110px] tracking-[0.03em] leading-[115px]">Oops... </h1>
                            <p className="text font-poppins leading-6">The Whishlist Is Empty</p>
                        </div>
                        <div className="flex justify-center">
                            <Button text="Go to Home" path="/"/>
                        </div>
            </Container>
        )


        const existWhishlist =(
            <div className="whishlist mt-[60px]">
                <Container>
                    <div className="heading">
                        <Specialheader title="Whishlist" tag="Yours">
                            <Whishlistbutton onClick={()=>addAllTocart(whislistItems)}>Move All To Bag</Whishlistbutton>
                        </Specialheader>
                    </div>
                    
                    {whislistItems.length > 0 && <ul className="products-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-[30px] mt-[30px]">
                        {whislistItems.filter(Boolean).map((item) => <Productcard key={item.id} product={item} showdelete onClickTrash={handleRemoveFromWhishlist}/>)}
                    </ul>}
                </Container>
            </div>
        )

        return(
            <>
            {whislistItems.length===0 && emptyWhishlist}
            {whislistItems.length>0 && existWhishlist}
            </>
            
        )
    }