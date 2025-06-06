import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const RootLayout = () => {

    return (
        <div className="max-w-11/12 mx-auto">
            <div>
                <Navbar></Navbar>
            </div>

            <Outlet></Outlet>

            <footer>
                <Footer></Footer>
            </footer>
        </div>
    )
}

export default RootLayout;