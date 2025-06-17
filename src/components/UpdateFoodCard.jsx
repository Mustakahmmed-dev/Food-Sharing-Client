import { useLoaderData, useNavigate } from "react-router";
import { toast } from "react-toastify";

const serverLink = import.meta.env.VITE_ServerLink;

const UpdateFoodCard = () => {
    const loadedData = useLoaderData();
    // console.log(loadedData);
    const { _id, title, quantity, pickupLocation, name, image, expiredDate, email, donorImage, availability, additionalNotes } = loadedData;
   const navigate = useNavigate();

    const handleUpdateFood = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedData = Object.fromEntries(formData.entries());
        // console.log(updatedData);

        // Update connection with server
        fetch(`${serverLink}/posts/${loadedData._id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedData),
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount > 0) {
                    toast.success("Updated!");
                    navigate("/manage-foods")
                }
            });

    }

    return (
        <div className="max-w-xl mx-auto my-6 shadow-sm p-5">
            <form onSubmit={handleUpdateFood} className="space-y-4">

                <h3 className="font-bold text-lg text-cyan-600 mb-4">Update Food Information</h3>

                <div>
                    <label className="label" htmlFor="title">Title</label>
                    <input type="text" name="title" defaultValue={title} className="input input-bordered w-full" required />
                </div>

                <div>
                    <label className="label" htmlFor="image">Food Image URL</label>
                    <input type="text" name="image" defaultValue={image} className="input input-bordered w-full" required />
                </div>

                <div>
                    <label className="label" htmlFor="donorImage">Donor Image URL</label>
                    <input type="text" name="donorImage" defaultValue={donorImage} className="input input-bordered w-full" />
                </div>

                <div>
                    <label className="label" htmlFor="email">Donor Email</label>
                    <input type="email" name="email" defaultValue={email} className="input input-bordered w-full" readOnly />
                </div>

                <div>
                    <label className="label" htmlFor="name">Donor Name</label>
                    <input type="text" name="name" defaultValue={name} className="input input-bordered w-full" readOnly />
                </div>

                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="label" htmlFor="quantity">Quantity</label>
                        <input type="number" name="quantity" defaultValue={quantity} className="input input-bordered w-full" />
                    </div>
                    <div className="flex-1">
                        <label className="label" htmlFor="availability">Availability</label>
                        <select name="availability" defaultValue={availability} className="select select-bordered w-full">
                            <option value="available">Available</option>
                            <option value="unavailable">Unavailable</option>
                            <option value="delivered">Delivered</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="label" htmlFor="pickupLocation">Pickup Location</label>
                    <input type="text" name="pickupLocation" defaultValue={pickupLocation} className="input input-bordered w-full" />
                </div>

                <div>
                    <label className="label" htmlFor="expiredDate">Expiry Date</label>
                    <input type="date" name="expiredDate" defaultValue={expiredDate} className="input input-bordered w-full" />
                </div>

                <div>
                    <label className="label" htmlFor="additionalNotes">Additional Notes</label>
                    <textarea name="additionalNotes" defaultValue={additionalNotes} className="textarea textarea-bordered w-full h-24"></textarea>
                </div>

                <div className="mt-4">
                    <button type="submit" className="btn bg-cyan-500 text-white w-full">Update Food</button>
                </div>
            </form>
        </div>
    )
}

export default UpdateFoodCard