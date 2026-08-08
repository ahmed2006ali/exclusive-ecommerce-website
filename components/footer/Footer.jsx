import Container from "../ui/Container";
import Footericons from "./Footericons";
import Footerlist from "./Footerlist";
import Logo from "./Logo";

export default function Footer(){
    const list1 =[
        {
            id:1,
            name:"111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.",
        },
        {
            id:2,
            name:"exclusive@gmail.com",
        },
        {
            id:3,
            name:"+88015-88888-9999",
        },
    ]


    const list2=[
        {
            id:4,
            name:"My Account",
            link:"/"
        },
        {
            id:5,
            name:"Login / Register",
            link:"/register"
        },
        {
            id:6,
            name:"Cart",
            link:"cart"
        },
        {
            id:7,
            name:"Wishlist",
            link:"whishlist"
        },
        {
            id:8,
            name:"Shop",
            link:"products"
        },
    ]
    const list3=[
        {
            id:9,
            name:"Privacy Policy",
            link:"/"
        },
        {
            id:10,
            name:"Terms Of Use",
            link:"/"
        },
        {
            id:11,
            name:"FAQ",
            link:"/"
        },
        {
            id:12,
            name:"Contact",
            link:"contact"
        }
    ]



    return(
        <footer className="bg-black mt-50 pb-10">
            <Container>
                <div className="list-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-21.75 py-15">
                    <Logo/>
                    <Footerlist title="Support" list={list1} isnotLink={true}/>
                    <Footerlist title="Account" list={list2} />
                    <Footerlist title="Quick Link" list={list3} />
                    <Footericons/>
                </div>
            </Container>
                <div className="border-t border-t-white/50 text-center ">
                    <p className="text-white opacity-60 pt-4 font-poppins leading-6">&copy; Copyright Rimel 2022. All right reserved</p>
                </div>
        </footer>
    )
}