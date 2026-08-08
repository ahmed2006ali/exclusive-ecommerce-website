import { Outlet } from "react-router-dom";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import  { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <>
    <Toaster/>
    <Header/>
    <main>
      <Outlet/>
    </main>
    <Footer/>
    </>
  );
}