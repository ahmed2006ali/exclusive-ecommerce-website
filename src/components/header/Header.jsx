import BottomHeader from "./BottomHeader";
import Topheader from "./TopHeader";

export default function Header(){
    return(
        <header className="relative after:absolute after:w-full after:h-[0.5px] after:-bottom-4 after:left-0 after:bg-gray-300">
            <Topheader/>
            <BottomHeader/>
        </header>
    )
}