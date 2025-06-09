import Lottie from "lottie-react";
import errorAnimation from "../../public/errorAnimation.json";
import { Link } from "react-router";

const ErrorPage = () => {
    return(
        <div className="h-screen flex items-center flex-col justify-center">
           <Lottie animationData={errorAnimation} loop={true}></Lottie>
           <Link to="/" className="btn btn-neutral">Go back</Link>
        </div>
    )
}

export default ErrorPage;