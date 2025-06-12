
const FoodPostCard = ({ post }) => {
    // console.log(post)
    const { title, quantity, pickupLocation, image, availability, additionalNotes, expiredDate, name, email, donorImage } = post;
    return (
        <div className="bg-slate-200 p-4 rounded-lg">
            <h2 className="text-xl font-semibold"> {title} </h2>
            <div className="border border-gray-300 my-2"></div>
            
        </div>
    )
}

export default FoodPostCard;