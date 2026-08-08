    import Ad from "../components/home/Ad";
    import Bestselling from "../components/home/Bestselling";
    import Features from "../components/home/Features";
    import Flashsales from "../components/home/Flashsales";
    import Hero from "../components/home/Hero";
    import PromoGrid from "../components/home/Promogrid";

    export default function Home() {
        return(
            <div className="home">
                <Hero/>
                <Flashsales/>
                <Bestselling/>
                <Ad/>
                <PromoGrid/>
                <Features/>
            </div>
        )
    }