import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";

const Banner = () => {
    return (
        <div className="hero min-h-screen">
            <div className="hero-content flex-col md:flex-row">

                <div className="flex-1">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-500 via-pink-500 to-red-500 bg-clip-text text-transparent">
                        <Typewriter
                            loop={true}
                            words={["Share Surplus. Spread Smiles.", "Donate Food. Defeat Hunger.", "Fight Waste with a Plate.", "Turn Extra into Impact.", "Give a Meal, Make a Difference."]}
                        />
                    </h1>

                    <p className="py-6">
                        Connect with your community by sharing food, reducing waste, and supporting those in need. Together, we make sure no meal goes to waste.
                    </p>
                    <button className="btn bg-gradient-to-r from-orange-500 via-pink-500 to-red-500 text-white border-none shadow-lg hover:brightness-110 transition">Get Started</button>
                </div>

                <div className="flex-1 p-2">
                    <motion.img
                        src="https://i.ibb.co/Kj298Jqw/pexels-photo-6646864.jpg"
                        className="rounded-lg shadow-2xl object-cover"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatType: "loop",
                            ease: "easeInOut"
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

export default Banner;