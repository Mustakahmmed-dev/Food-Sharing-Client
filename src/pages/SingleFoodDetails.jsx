import { useLoaderData, useParams } from "react-router";
import RequestFood from "../components/RequestFood";

const SingleFoodDetails = () => {
    const loadedData = useLoaderData();
    const { id } = useParams();
    // console.log(id);

    const singleData = loadedData.find(data => data._id === id);
    const { title, quantity, pickupLocation, image, availability, additionalNotes, expiredDate, name, email, donorImage } = singleData;

    return (
        <div className="max-w-4xl mx-auto my-10 p-6 bg-white shadow-md rounded-lg">
            <h1 className="text-3xl capitalize font-bold text-cyan-600 mb-6 text-center">{title}</h1>

            <div className="mb-6">
                <img src={image} alt={title} className="w-full h-80 object-cover rounded-lg" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                    <p className="text-lg"><span className="font-semibold text-gray-700">Quantity:</span> {quantity}</p>
                    <p className="text-lg"><span className="font-semibold text-gray-700">Pickup Location:</span> {pickupLocation}</p>
                    <p className="text-lg"><span className="font-semibold text-gray-700">Expired Date:</span> {expiredDate}</p>
                    <p className="text-lg">
                        <span className="font-semibold text-gray-700">Availability:</span>
                        <span className={`font-bold ${availability === 'available' ? 'text-green-600' : 'text-red-600'}`}>
                            {availability}
                        </span>
                    </p>
                </div>

                <div className="flex gap-4 items-center">
                    <img src={donorImage} alt={name} className="w-16 h-16 rounded-full object-cover" />
                    <div>
                        <p className="font-semibold text-gray-700">{ name }</p>
                        <p className="text-sm text-gray-500">{email}</p>
                    </div>
                </div>
            </div>

            <div className="mt-8 mb-3">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Additional Notes</h3>
                <p className="text-gray-600 leading-relaxed">{additionalNotes}</p>
            </div>
            {/* Details in Modal */}
            <RequestFood singleData={singleData}></RequestFood>
        </div>
    )
}

export default SingleFoodDetails;