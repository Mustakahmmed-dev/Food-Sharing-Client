import { Link } from "react-router";
import Swal from "sweetalert2";

const ManageFoodRow = ({ data }) => {
    const { _id, title, quantity, name, donorImage, availability, expiredDate } = data;
    // console.log(data)

    const handleDelete = () => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                // Perform DELETE if confirmed
                fetch(`http://localhost:5000/posts/${_id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount > 0) {
                            Swal.fire('Deleted!', 'Your item has been deleted.', 'success');
                            window.location.reload();
                        }
                    });
            }
        });
    };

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
                    <Link to={`/manage-foods/update/${_id}`}> Update </Link>
                    <button onClick={handleDelete} className="btn btn-sm">Delete</button>
                </div>
            </td>
        </tr>
    )
}

export default ManageFoodRow;