import { Truck, Headphones, ShieldCheck } from 'lucide-react'
import Feat from './Feat'
export default function Features(){
    const features =[
        {
            id:1,
            icon:<Truck size={24} color="#fff" />,
            title:"FREE AND FAST DELIVERY",
            desc:"Free delivery for all orders over $140"
        },
        {
            id:2,
            icon:<Headphones size={24} color="#fff" />,
            title:"24/7 CUSTOMER SERVICE",
            desc:"Friendly 24/7 customer support"
        },
        {
            id:3,
            icon:<ShieldCheck size={24} color="#fff" />,
            title:"MONEY BACK GUARANTEE",
            desc:"We return money within 30 days"
        }
    ]
    
    return(
        <div className="features grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[88px]">
            {features.map((feat)=><Feat key={feat.id} icon={feat.icon} title={feat.title} desc={feat.desc} />)}
        </div>
    )
}