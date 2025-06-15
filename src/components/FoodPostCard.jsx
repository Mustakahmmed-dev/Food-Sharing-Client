import { Link } from "react-router";

const FoodPostCard = ({ post }) => {
    // console.log(post)
    const {_id, title, quantity, pickupLocation, image, availability, additionalNotes, expiredDate, name, email, donorImage } = post;
   
    return (
        <div className="card bg-base-100 shadow-xl">
            <figure>
                <img src={image} alt={title} className="h-48 w-full object-cover" />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-lg font-semibold capitalize">{title}</h2>

                <div className="flex justify-between text-sm">
                    <p className="font-semibold">Quantity: <span className={`${availability == 'available' ? 'text-green-500' : 'text-red-500'}`}>{quantity}</span> </p>
                    <p className="font-semibold">Available:<span className={`${availability == 'available' ? 'text-green-500' : 'text-red-500'}`}>{availability}</span> </p>
                </div>

                <p className="text-sm"><span className="font-medium">Pickup:</span> {pickupLocation}</p>
                <p className="text-sm"><span className="font-medium">Expires:</span> {expiredDate}</p>

                <div className="flex items-center gap-2 mt-3">
                    <img src={donorImage} alt={name} className="w-8 h-8 rounded-full object-cover" />
                    <p className="text-sm text-gray-600">{name}</p>
                </div>

                <div className="card-actions mt-4 justify-end">
                    <Link to={`/food-details/${_id}`} className="btn btn-sm btn-info text-white">
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default FoodPostCard;