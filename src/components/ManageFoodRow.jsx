
const ManageFoodRow = ({data}) => {
    const {title, quantity, name, donorImage, availability, expiredDate} = data;
    // console.log(data)
    
    return (
        <tr>
            <td>
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                            <img
                                src={donorImage}
                                alt="Food image" />
                        </div>
                    </div>
                    <div>
                        <div className="font-bold"> {name} </div>
                        <div className="text-sm opacity-50"> donor </div>
                    </div>
                </div>
            </td>
            <td className="font-semibold"> {title} </td>
            <td> {quantity} </td>
            <td> {expiredDate} </td>
            <td className="text-green-500 font-semibold"> {availability} </td>
            <td>
                <div className="flex items-center">
                    <button className="btn btn-sm">Update</button>
                    <button className="btn btn-sm">Delete</button>
                </div>
            </td>
        </tr>
    )
}

export default ManageFoodRow;