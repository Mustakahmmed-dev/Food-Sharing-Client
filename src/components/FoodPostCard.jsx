import { Link } from "react-router";

const FoodPostCard = ({ post }) => {
    // console.log(post)
    const { title, quantity, pickupLocation, image, availability, additionalNotes, expiredDate, name, email, donorImage } = post;
    return (
        <div className="card bg-base-100 shadow-xl">
            <figure>
                <img src={image} alt={title} className="h-48 w-full object-cover" />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-lg font-semibold">{title}</h2>

                <div className="flex justify-between text-sm text-green-500">
                    <p className="font-semibold"><span>Quantity:</span> {quantity}</p>
                    <p className="font-semibold"><span>Available:</span> {availability}</p>
                </div>

                <p className="text-sm"><span className="font-medium">Pickup:</span> {pickupLocation}</p>
                <p className="text-sm"><span className="font-medium">Expires:</span> {expiredDate}</p>

                <div className="flex items-center gap-2 mt-3">
                    <img src={donorImage} alt={name} className="w-8 h-8 rounded-full object-cover" />
                    <p className="text-sm text-gray-600">{name}</p>
                </div>

                <div className="card-actions mt-4 justify-end">
                    <Link className="btn btn-sm btn-info text-white">
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default FoodPostCard;