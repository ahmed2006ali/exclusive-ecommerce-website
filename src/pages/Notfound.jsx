import Container from "../components/Container";
import Button from "../components/ui/Button";

export default function Notfound(){
    return(
        <Container>
            <div className="text text-center flex flex-col gap-10 mb-20 pt-[140px] justify-center">
                <h1 className="font-inter text-center font-medium text-black text-[110px] tracking-[0.03em] leading-[115px]">404 Not Found</h1>
                <p className="text font-poppins leading-6">Your visited page not found. You may go home page.</p>
            </div>
            <div className="flex justify-center">
                <Button text="Back to home page" path="/"/>
            </div>
        </Container>
    )
}