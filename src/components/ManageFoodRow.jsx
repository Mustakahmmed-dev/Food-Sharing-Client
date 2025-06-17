import { Link } from "react-router";
import Swal from "sweetalert2";
import { useMutation, useQueryClient } from '@tanstack/react-query';

const serverLink = import.meta.env.VITE_ServerLink;

const ManageFoodRow = ({ data }) => {
    const { _id, title, quantity, name, donorImage, availability, expiredDate } = data;
    // console.log(data)

    const queryClient = useQueryClient();
    const { mutate: deleteFood } = useMutation({
        mutationFn: async (_id) => {
            const res = await fetch(`${serverLink}/posts/${_id}`, {
                method: 'DELETE',
            });
            return res.json();
        },
        onSuccess: (data) => {
            if (data.deletedCount > 0) {
                Swal.fire('Deleted!', 'Your item has been deleted.', 'success');
                queryClient.invalidateQueries({ queryKey: ['foods'] }); // Invalidate relevant query key
            }
        },
        onError: () => {
            Swal.fire('Error!', 'Failed to delete the item.', 'error');
        },
    });

    const handleDelete = () => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!',
        }).then((result) => {
            if (result.isConfirmed) {
                deleteFood(_id);
                window.location.reload();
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