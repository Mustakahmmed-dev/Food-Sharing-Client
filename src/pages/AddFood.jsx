
import { use } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { toast } from "react-toastify";

const serverLink = import.meta.env.VITE_ServerLink;

const AddFood = () => {
    const { user } = use(AuthContext);

    const handlePost = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        // console.log(data)

        //Send data to server and mongodb
        fetch(`${serverLink}/posts`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(res => res.json())
        .then(resData => {
            // console.log("after posting, ", resData)
            toast.success("Post successful!");
            form.reset();
        })

    }

    return (
        <div className="max-w-3xl mx-auto bg-white shadow-md rounded px-8 py-6">
            <div>
                <h2 className="text-2xl text-cyan-500 font-semibold mb-6 text-center">Donate Food Now</h2>
                <p className="mb-6 text-gray-700">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates iure ipsam perferendis commodi repellat vel deserunt ab expedita ducimus adipisci?
                </p>
            </div>
            <form onSubmit={handlePost} className="space-y-4">
                <input type="text" name="title" placeholder="Food name" className="input input-bordered w-full" required />

                <input type="text" name="image" placeholder="Food image url" className="input input-bordered w-full" required />

                <input type="number" name="quantity" placeholder="Food quantity" className="input input-bordered w-full" required />

                <input type="text" name="pickupLocation" placeholder="Pickup location" className="input input-bordered w-full" required />

                <input type="date" name="expiredDate" placeholder="Expired Date/Time" className="input input-bordered w-full" required />

                <textarea name="additionalNotes" placeholder="Additional Notes " className="textarea textarea-bordered w-full" rows="4" required></textarea>


                <select name="availability" className="select select-bordered w-full" required>
                    <option value="available" defaultChecked>Available</option>
                    <option value="not available">Not Available</option>
                    <option value="upcoming">Upcoming</option>
                </select>
                <label htmlFor="Donor Details" className="label">Donor Details</label>
                <input type="text" name="donorImage" value={`${user.photoURL && user.photoURL}`} readOnly className="input input-bordered w-full bg-gray-100 cursor-not-allowed" />
                <input type="text" name="name" value={`${user.displayName && user.displayName}`} readOnly className="input input-bordered w-full bg-gray-100 cursor-not-allowed" />
                <input type="email" name="email" value={`${user.email && user.email}`} readOnly className="input input-bordered w-full bg-gray-100 cursor-not-allowed" />

                <button type="submit" className="btn text-white bg-info w-full">Publish Post</button>
            </form>
        </div>
    )
}

export default AddFood;