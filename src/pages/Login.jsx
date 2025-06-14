; import { FaGoogle } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../contexts/AuthContext";
import { use } from "react";
import { toast } from "react-toastify";

const Login = () => {
    const { loginUser, handleGoogleLogin } = use(AuthContext);

    const location = useLocation();
    const navigate = useNavigate();
    // console.log(location.state)

    const handleLoginUser = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        loginUser(email, password)
            .then(result => {
                toast.success("Login successful!");
                navigate(`${location.state ? location.state : '/'}`);
            }).catch(error => {
                toast.error(error.message)
            })

    }

    const handleGoogleLoginBtn = () => {
        handleGoogleLogin()
            .then(result => {
                toast.success("Login successful");
                navigate(`${location.state ? location.state : '/'}`);
            }).catch(error => {
                toast.error(error.message)
            })
    }
    return (
        <div className="hero  min-h-screen">

            <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className="text-3xl font-bold text-center mb-5">Login Into Your Account</h1>
                    <button onClick={handleGoogleLoginBtn} className="btn"> <FaGoogle size={25} /> Continue with Google</button>
                    <form onSubmit={handleLoginUser} action="">
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" name="email" className="input w-full" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" name="password" className="input w-full" placeholder="Password" />
                            <button type="submit" className="btn btn-neutral mt-4">Login</button>
                        </fieldset>
                    </form>

                    <p>Don't have an account? Please <Link to="/register" className="text-blue-500 font-bold underline">Register</Link> </p>
                </div>
            </div>

        </div>
    )
}

export default Login;