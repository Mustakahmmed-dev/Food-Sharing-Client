import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { use } from "react";
import { AuthContext } from "../contexts/AuthContext";
import Loader from "../components/Loader";

const RootLayout = () => {
    const {loading} = use(AuthContext);

    return (
        <div className=" md:max-w-11/12 mx-auto">
            <div>
                <Navbar></Navbar>
            </div>

            <main>
                {loading ? <Loader></Loader>: <Outlet></Outlet>}
            </main>

            <footer>
                <Footer></Footer>
            </footer>
        </div>
    )
}

export default RootLayout;