import Container from "../ui/Container";

export default function Ad(){
    return(
        <Container>
            <div className="relative mt-20">
            <img src="advertise.png" alt="Advertise" />
            <button className="absolute left-7.5 bottom-12.5 cursor-pointer  text-white bg-[#00FF66] px-12 py-4 rounded-sm">Buy Now</button>
            </div>
        </Container>
    )
}