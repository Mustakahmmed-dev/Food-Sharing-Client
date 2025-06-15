
const FoodRequestDetails = ({ data }) => {
    const {status, donorName, image, donorEmail, expiredDate, requestDate, pickupLocation, title } = data;

    return (
        <tr>
            <td>
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                            <img
                                src={image}
                                alt="Donor's photo" />
                        </div>
                    </div>
                    <div>
                        <div className="font-bold"> {donorName} </div>
                        <div className="text-sm opacity-50"> {donorEmail} </div>
                    </div>
                </div>
            </td>
            <td> {title} </td>
            <td> {pickupLocation} </td>
            <td> {requestDate} </td>
            <td> {expiredDate} </td>
            <td className="text-green-500 font-semibold"> {status} </td>
            <td>
                <div className="flex items-center">
                    <button className="btn btn-sm">Receive</button>
                    <button className="btn btn-sm">Cancel</button>
                </div>
            </td>
        </tr>
    )
}

export default FoodRequestDetails;