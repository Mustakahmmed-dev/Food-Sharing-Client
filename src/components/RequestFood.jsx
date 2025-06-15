
const RequestFood = ({ singleData }) => {
    const { _id, title, quantity, pickupLocation, image, availability, additionalNotes, expiredDate, name, email, donorImage } = singleData;

    const handleRequest = (e) => {
        e.preventDefault();
        const form = e.target;
        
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
                                <input type="text" value={title} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>
                                <label className="label" htmlFor="Food image">Food Image:
                                <input type="text" value={image} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>
                                <label className="label" htmlFor="Food id">Food ID:
                                <input type="text" value={_id} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>
                                <label className="label" htmlFor="Donor email">Donor Email:
                                <input type="email" value={email} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>
                                <label className="label" htmlFor="Donor name">Donor Name:
                                <input type="text" value={name} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>
                                <label className="label" htmlFor="Pickup location">Pickup Location:
                                <input type="text" value={pickupLocation} readOnly className="input input-bordered w-full bg-gray-100" />
                                </label>

                                <p className="text-gray-500 font-semibold mt-3">User Details:</p>
                                <label className="label" htmlFor="User email">User email:
                                <input type="email" value={"User email address"} readOnly className="input input-bordered w-full bg-gray-100" />

                                </label>
                                <div className="flex gap-1 my-2">
                                   <label className="label" htmlFor="Expiring date">Expires at:
                                     <input type="text" value={expiredDate} readOnly className="input input-bordered bg-cyan-100 font-semibold" />
                                   </label>
                                    <label className="label" htmlFor="Requesting date">Requesting at:
                                        <input type="text" value={new Date().toISOString().split('T')[0]} readOnly className="input input-bordered bg-cyan-100 font-semibold" />
                                    </label>
                                </div>
                                <textarea value={additionalNotes}></textarea>
                                <button type="submit" className="btn">Confirm Request</button>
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