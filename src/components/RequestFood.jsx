import { use } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const serverLink = import.meta.env.VITE_ServerLink;

const RequestFood = ({ singleData }) => {
    const {user} = use(AuthContext);
    const navigate = useNavigate();

    const { _id, title, quantity, pickupLocation, image, availability, additionalNotes, expiredDate, name, email, donorImage } = singleData;

    const handleRequest = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        data.status = "requested";
        
        fetch(`${serverLink}/requests`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
            .then(res => res.json())
            .then(result => {
                if (result.success) {
                    toast.success("Food request successful!");
                    navigate("/my-requests")
                } else {
                    toast.error("Failed to request food.");
                }
            }).catch(error => toast.error(error.message));

    }
    return (
        <div>
            <button className="btn bg-cyan-500 text-white btn-wide" onClick={() => document.getElementById('my_modal_5').showModal()}>Request Food</button>
            <dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle">
                <div className="modal-box">
                    <h3 className="font-bold text-lg capitalize text-cyan-500 mb-3">Request: {title} </h3>
                    <div>
                        <form onSubmit={handleRequest} action="">
                            <div className="flex flex-col gap-2">
                                <label className="label" htmlFor="Title">Title:
                                    <input name="title" type="text" value={title} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>
                                <label className="label" htmlFor="Food image">Food Image:
                                    <input name="image" type="text" value={image} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>
                                <label className="label" htmlFor="Food id">Food ID:
                                    <input name="foodId" type="text" value={_id} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>
                                <label className="label" htmlFor="Donor email">Donor Email:
                                    <input name="donorEmail" type="email" value={email} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>
                                <label className="label" htmlFor="Donor name">Donor Name:
                                    <input name="donorName" type="text" value={name} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>
                                <label className="label" htmlFor="Pickup location">Pickup Location:
                                    <input name="pickupLocation" type="text" value={pickupLocation} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>

                                <p className="text-gray-500 font-semibold mt-3">User Details:</p>
                                <label className="label" htmlFor="User email">User email:
                                    <input name="userEmail" type="email" value={user.email} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>
                                <div className="flex gap-1 my-2">
                                    <label className="label" htmlFor="Expiring date">Expires at:
                                        <input name="expiredDate" type="text" value={expiredDate} readOnly className="input input-bordered bg-cyan-100 font-semibold" />
                                    </label>
                                    <label className="label" htmlFor="Requesting date">Requesting at:
                                        <input name="requestDate" type="text" value={new Date().toISOString().split('T')[0]} readOnly className="input input-bordered bg-cyan-100 font-semibold" />
                                    </label>
                                </div>
                                <textarea className="textarea textarea-bordered w-full bg-gray-100" name="note" defaultValue={additionalNotes}></textarea>
                                <button type="submit" className="btn bg-cyan-500 text-white">Confirm Request</button>
                            </div>

                        </form>
                    </div>

                    <div className="modal-action">
                        <form method="dialog border">
                            <button className="btn btn-warning btn-small">Close</button>
                        </form>
                    </div>

                </div>
            </dialog>
        </div>
    )
}

export default RequestFood;