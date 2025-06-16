import { Suspense, use, useEffect, useState } from "react";
import { LuGrid2X2Check } from "react-icons/lu";
import { CiGrid2V } from "react-icons/ci";
import FoodPostCard from "../components/FoodPostCard";
import { AuthContext } from "../contexts/AuthContext";
import { data } from "react-router";

const foodsServer = import.meta.env.VITE_ServerLink;

const AvailableFoods = () => {
    const { loading, setLoading } = use(AuthContext);
    const [searchTexts, setSearchTexts] = useState('');
    const [posts, setPosts] = useState([]);
    const [layout, changeLayout] = useState(false);
    // console.log(posts)

    useEffect(() => {
        fetch(`http://localhost:5000/posts`)
            .then(res => res.json())
            .then(data => {
                const availableFoods = data.filter(food => food.availability === 'available');
                availableFoods.sort((a, b) => new Date(a.expiredDate) - new Date(b.expiredDate));
                setPosts(availableFoods);
                setLoading(false)
            })
    }, [])

    const handleSearch = () => {
        if (searchTexts.trim() == '') {
        setPosts(posts);
    } else {
        const filtered = posts.filter(post =>
            post.title.toLowerCase().includes(searchTexts.toLowerCase())
        );
        setPosts(filtered);
    }
    }
    return (
        <div className="min-h-screen my-10 md:max-w-10/12 mx-auto">
            <div>
                <h1 className="text-3xl text-center font-bold my-10 text-cyan-500">Available Foods</h1>
                <div className="flex gap-2 justify-between items-center my-4">
                    <div>
                        <h2 className=" text-gray-500">Change Layout</h2>
                        <button onClick={() => changeLayout(!layout)} className="btn btn-sm">
                            {layout ? <LuGrid2X2Check size={30} /> : <CiGrid2V size={30} />}
                        </button>
                    </div>
                    <div className="flex flex-col md:flex-row items-center">
                        <input type="text" onChange={(e) => setSearchTexts(e.target.value)} value={searchTexts} className="input" placeholder="Search by title" />
                        <button onClick={handleSearch} className="btn btn-info">Search</button>
                    </div>
                </div>
            </div>
            <div className="border border-gray-300 mb-5"></div>

            <div className={`grid ${layout ? "grid-cols-2" : "grid-cols-3"} gap-4 my-6`}>
                {
                    posts.map(post => <FoodPostCard post={post} key={post._id}></FoodPostCard>)
                }
            </div>

        </div>
    )
}

export default AvailableFoods;