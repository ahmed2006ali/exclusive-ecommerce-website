import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import Category from "./pages/Category";
import getProductsbyCategoryName, { getAllProducts, getProductById } from "./services/productsdata";
import Bestproducts from "./pages/Bestproducts";
import Products from "./pages/Products";
import Notfound from "./pages/Notfound";
import Productdeatils from "./pages/ProductDetails";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Register from "./pages/Register";
import Whishlist from "./pages/Whishlist";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";


const router = createBrowserRouter([
    {
        path: "/",
        element: <App/>,
        children:[
            {
                index:true,
                element: <Home/>
            },
            {
                path:"home",
                element: <Home/>
            },
            {
                path:"category/:categoryName",
                element: <Category/>,
                loader:({ params })=>getProductsbyCategoryName(params.categoryName)
            },
            {
                path:"products",
                element:<Products/>,
                loader:()=>getAllProducts()
            },
            {
                path:"products/:id",
                element:<Productdeatils/>,
                loader:({params})=>getProductById(params.id)
            },
            {
                path:"products/best-selling",
                element:<Bestproducts/>
            },
            {
                path:"contact",
                element:<Contact/>
            },
            {
                path:"cart",
                element:<Cart/>
            },
            {
                path:"register",
                element:<Register/>
            },
            {
                path:"whishlist",
                element:<Whishlist/>
            },
            {
                path:"login",
                element:<Login/>
            },
            {
                path:"checkout",
                element:<Checkout/>
            },
            {
                path:"orders",
                element:<Orders/>
            },
            {
                path: "*", 
                element: <Notfound />
            }

        ]
    }
])


export default router;