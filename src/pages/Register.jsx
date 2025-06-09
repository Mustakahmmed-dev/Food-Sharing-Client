import { use, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../contexts/AuthContext";
import { toast } from "react-toastify";

const Register = () => {
    const { createUser, updateUser, setUser } = use(AuthContext);
    const [error, setError] = useState('');

    const handleRegister = (e) => {
        e.preventDefault();
        const form = e.target;

        const name = form.name.value;
        const email = form.email.value;
        const photo = form.photo.value;
        const password = form.password.value;

        setError('');

        const isValid = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(password);
        if (!isValid) {
            setError("Password must have at least six characters, one Uppercase and one lowercase at least.");
            return;
        }

        createUser(email, password)
            .then(result => {
                const createdUser = result.user;
                updateUser({ displayName: name, photoURL: photo }).then(() => {
                    toast.success("Congrats! Your account has been created successfully.")
                    setUser(createdUser)
                })

            }).catch(error => {
                toast.error(error.message)
            })
    }

    return (
        <div className="hero min-h-screen">

            <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className="text-3xl font-bold text-center mb-5">Register Your Account</h1>
                    <form onSubmit={handleRegister} action="">
                        <fieldset className="fieldset">
                            <label className="label">Full Name</label>
                            <input type="text" name="name" className="input w-full" placeholder="Full name" />
                            <label className="label">Email</label>
                            <input type="email" name="email" className="input w-full" placeholder="Email" />
                            <label className="label">Photo URL</label>
                            <input type="text" name="photo" className="input w-full" placeholder="Paste your photo url" />
                            <label className="label">Password</label>
                            <input type="password" name="password" className="input w-full" placeholder="Password" />
                            <button type="submit" className="btn btn-neutral mt-4">Create account</button>
                        </fieldset>
                    </form>
                    <p className="text-red-500 font-semibold"> {error && error} </p>

                    <p>Already have an account? Please <Link to="/login" className="text-blue-500 font-bold underline">Login</Link> </p>
                </div>
            </div>

        </div>
    )
}

export default Register;