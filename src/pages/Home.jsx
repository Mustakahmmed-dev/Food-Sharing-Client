import Banner from "../components/Banner";
import FeaturedFoods from "../components/FeaturedFoods";
import FrequentlyAskedQuestion from "../components/FrequentlyAskedQuestion";
import Testimonials from "../components/Testimonials";

const Home = () => {
    return(
        <div>
            <Banner></Banner>
            <FeaturedFoods></FeaturedFoods>
            <Testimonials></Testimonials>
            <FrequentlyAskedQuestion></FrequentlyAskedQuestion>
        </div>
    )
}

export default Home;