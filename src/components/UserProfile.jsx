import { use } from "react";
import { AuthContext } from "../contexts/AuthContext";

const UserProfile = () => {
    const {user} = use(AuthContext);

    return (
        <div className="space-y-4 my-2">
            <img className="rounded-full w-24" src={user && user.photoURL} alt="User profile photo" />
            <div className="border border-gray-300"></div>
            <div className="text-gray-700">
                <h2>Name: {user && user.displayName} </h2>
                <p>Email: {user && user.email} </p>
            </div>
        </div>
    )
}

export default UserProfile;