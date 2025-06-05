import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const RootLayout = () => {
   
    return(
        <div className="max-w-11/12 mx-auto">
            <div>
                <Navbar></Navbar>
            </div>

            <Outlet></Outlet>

            Footer parts
        </div>
    )
}

export default RootLayout;