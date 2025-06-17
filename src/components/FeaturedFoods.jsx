import { Suspense, useEffect, useState } from "react";
import { toast } from "react-toastify";
import FeaturedFoodCard from "./FeaturedFoodCard";
import { Link } from "react-router";
import Loader from "./Loader";
import { useQuery } from "@tanstack/react-query";

const serverLink = import.meta.env.VITE_ServerLink;
// console.log(serverLink)

const FeaturedFoods = () => {
    const { data: food = [], isLoading } = useQuery({
        queryKey: ['featuredFoods'],
        queryFn: () =>
            fetch(`${serverLink}/posts`)
                .then(res => res.json())
                .then(data => data.sort((a, b) => b.quantity - a.quantity).slice(0, 6))
    });

    if (isLoading) return <p>Loading...</p>;

    return (
        <div className="text-center my-10">
            <div>
                <h1 className="text-3xl font-bold text-cyan-500 my-2">Featured Foods</h1>
                <p>
                    Discover our top-picked food donations, carefully selected based on quantity and freshness. These featured items are available in high demand and are ready for immediate pickup. Explore the most generous contributions from our donors and grab what’s best for your needs!
                </p>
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