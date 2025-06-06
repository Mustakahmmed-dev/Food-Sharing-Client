import { Link } from "react-router";

const Register = () => {
    return (
        <div className="hero min-h-screen">
               
                <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl">
                    <div className="card-body">
                        <h1 className="text-3xl font-bold text-center mb-5">Register Your Account</h1>
                        <form action="">
                            <fieldset className="fieldset">
                                <label className="label">Full Name</label>
                                <input type="text" className="input w-full" placeholder="Full name" />
                                <label className="label">Email</label>
                                <input type="email" className="input w-full" placeholder="Email" />
                                <label className="label">Photo URL</label>
                                <input type="text" className="input w-full" placeholder="Paste your photo url" />
                                <label className="label">Password</label>
                                <input type="password" className="input w-full" placeholder="Password" />
                                <button className="btn btn-neutral mt-4">Create account</button>
                            </fieldset>
                        </form>
                        <p>Already have an account? Please <Link to="/login" className="text-blue-500 font-bold underline">Login</Link> </p>
                    </div>
                </div>

        </div>
    )
}

export default Register;