import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./Components/Header";
import Body from "./Components/Body";
import { createBrowserRouter , Outlet, RouterProvider } from "react-router-dom";
import About from "./Components/About";
import ContactUs from "./Components/ContactUs";
import Error from "./Components/Error";
import RestaurentMenu from "./Components/RestaurentMenu";
const AppLayout = () => {
return(
    <>
    <div>
     <Header/>
     <Outlet/>
    </div>
    </>
)
}
const appRouter = createBrowserRouter([
    {
        path : "/",
        element : <AppLayout/>,
        children : [
             {
        path : "/",
        element : <Body/>,
         },
    {
        path : "/about",
        element : <About/>,
    },
    {
        path : "/contactUs",
        element : <ContactUs/>,
    },
     {
        path : "/restaurentMenu/:resId",
        element : <RestaurentMenu />,
    },
     ],
        errorElement : <Error/>,
    },
])
const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(<RouterProvider router = {appRouter} />)