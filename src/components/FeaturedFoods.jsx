import { Suspense, useEffect, useState } from "react";
import { toast } from "react-toastify";
import FeaturedFoodCard from "./FeaturedFoodCard";
import { Link } from "react-router";
import Loader from "./Loader";
import { useQuery } from "@tanstack/react-query";

const FeaturedFoods = () => {
    const { data: food = [], isLoading } = useQuery({
        queryKey: ['featuredFoods'],
        queryFn: () =>
            fetch('http://localhost:5000/posts')
                .then(res => res.json())
                .then(data => data.sort((a, b) => b.quantity - a.quantity).slice(0, 6))
    });

    if (isLoading) return <p>Loading...</p>;

    return (
        <div className="text-center my-10">
            <div>
                <h1 className="text-3xl my-2">Featured Foods</h1>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel nobis autem molestiae repellat. Tempore fugiat reiciendis iure excepturi numquam ducimus?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-8 gap-5">
                <Suspense fallback={<span>Loading...</span>}>
                    {
                        food.map(foo => <FeaturedFoodCard key={foo._id} foo={foo}></FeaturedFoodCard>)
                    }
                </Suspense>
            </div>
            <Link to="/available-foods" className="btn btn-wide bg-cyan-500 text-white my-4">See All Posts</Link>

        </div>
    )
}

export default FeaturedFoods;