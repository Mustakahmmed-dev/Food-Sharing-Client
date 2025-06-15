import { useLoaderData } from "react-router";
import UserProfile from "../components/UserProfile";
import FoodRequestDetails from "../components/FoodRequestDetails";

const MyFoodRequests = () => {
    const loadedData = useLoaderData();
    console.log(loadedData);

    return (
            <div className="flex flex-col md:flex-row gap-4 my-10 relative">
                <div className="shadow-sm rounded-lg p-6 bg-slate-200 md:w-[300px] h-fit md:top-0 md:sticky">
                    <UserProfile></UserProfile>
                </div>

                <div className="flex-grow-1 shadow-sm rounded-lg p-2">
                    <h1 className="text-5xl font-bold mb-4 text-cyan-500 text-center">My Food Requests </h1>
                    <div className="overflow-x-auto">
                        <table className="table capitalize">
                            {/* head */}
                            <thead>
                                <tr>
                                    <th>Donor Info</th>
                                    <th>Title</th>
                                    <th>Pickup Location</th>
                                    <th>Requested Date</th>
                                    <th>Expires Date</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    loadedData.map(data => <FoodRequestDetails key={data._id} data={data}></FoodRequestDetails>)
                                }
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
    )
}

export default MyFoodRequests;