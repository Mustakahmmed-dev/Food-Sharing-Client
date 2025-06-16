import { Link } from "react-router";

const FeaturedFoodCard = ({ foo }) => {
    // console.log(foo)
    const { _id, title, quantity, image, availability, name, donorImage, expiredDate } = foo;

    return (
        <div className="card bg-slate-100 shadow-sm">
            <figure>
                <img
                    className="w-full h-[200px] object-cover rounded relative"
                    src={image}
                    alt="Shoes" />
            </figure>
            <div className="card-body text-left text-[18px]">
                <h2 className="text-2xl font-bold text-cyan-500 capitalize"> {title} </h2>
                <div className=" text-gray-700 font-semibold">
                    <p>Expires: {expiredDate} </p>
                    <p>Quantity: {quantity} </p>
                    <p>Availability: <span className="text-green-500 font-semibold"> {availability} </span> </p>
                </div>
                <div className="mt-2 flex gap-2 justify-between items-end">
                    <div>
                        <img className="w-14 rounded-full" src={donorImage} alt="Donor's image" />
                        <h2 className="font-semibold mt-2"> {name} </h2>
                    </div>
                    <Link to={`/food-details/${_id}`} className="btn bg-cyan-500 text-white">See details</Link>
                </div>
            </div>
        </div>
    )
}

export default FeaturedFoodCard;