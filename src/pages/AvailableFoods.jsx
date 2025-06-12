import { use, useEffect, useState } from "react";
import FoodPostCard from "../components/FoodPostCard";
import { AuthContext } from "../contexts/AuthContext";

const foodsServer = import.meta.env.VITE_ServerLink;

const AvailableFoods = () => {
    const { loading, setLoading } = use(AuthContext);
    const [posts, setPosts] = useState([]);
    // console.log(posts)

    useEffect(() => {
        fetch(`${foodsServer}/posts`)
            .then(res => res.json())
            .then(data => {
                setPosts(data);
                setLoading(false)
            })
    }, [])

    return (
        <div className="min-h-screen my-10 md:max-w-10/12 mx-auto">
            <div>
                <div> <h1 className="text-3xl text-center my-5">Available Foods</h1> </div>
            </div>
            <div className="border border-gray-300"></div>

            <div className={`grid grid-cols-3 gap-4`}>
                {
                    posts.map(post => <FoodPostCard post={post} key={post._id}></FoodPostCard>)
                }
            </div>

        </div>
    )
}

export default AvailableFoods;