import Container from "../ui/Container";
import Categories from "./Categories";
import HeroSlider from "./Heroslider";

export default function Hero(){
    return(
        <Container>
            <div className="flex items-center ">
                <Categories/>
                <HeroSlider/>
            </div>
        </Container>
    )
}