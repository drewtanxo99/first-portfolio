import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Mouse from "./Mouse";

const Layout = () => {
    useEffect(()=>{
        window.history.scrollRestoration = 'manual';
        window.scrollTo(0, 0);
    },[])
    return (
        <section className="cursor-none bg-gray-50">
            <Mouse/>
            <div>
                <Header />
            </div>
            <div className="relative z-10">
                <Outlet />
            </div>
            <div>
                <Footer />
            </div>
        </section>


    )
}

export default Layout;

