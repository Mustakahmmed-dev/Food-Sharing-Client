
const testimonials = [
        {
            name: "Fatima Noor",
            image: "https://i.ibb.co/CKkskXDW/1676412102828.jpg",
            quote: "This platform truly changed lives. The food donation system is seamless, and the people are kind-hearted.",
            title: "Community Volunteer"
        },
        {
            name: "Mohammad Anas",
            image: "https://i.ibb.co/HmrLrdQ/stock-photo-charity-donation-and-volunteering-concept-happy-smiling-male-volunteer-with-food-in-box.jpg",
            quote: "Managing donations has never been this easy. I love how organized and efficient the system is!",
            title: "Local Donor"
        },
        {
            name: "Layla Karim",
            image: "https://i.ibb.co/rfdfWcHK/images-q-tbn-ANd9-Gc-QO6l-w7mc-Zk5-Qds-YE-pp-EA-NUM4li-Jga-Yc-Tg-s.jpg",
            quote: "A blessing for our community. The transparency and communication are excellent!",
            title: "Aid Recipient"
        }
    ];


const Testimonials = () => {
    return (
        <div className="my-16 px-4 md:px-10 max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-cyan-600 mb-4">What People Are Saying</h2>
            <p className="text-center text-gray-500 mb-10 max-w-xl mx-auto">
                Hear from our donors, volunteers, and food recipients on how this platform is making a difference in real lives.
            </p>

            <div className="grid gap-8 md:grid-cols-3">
                {testimonials.map((item, index) => (
                    <div key={index} className="card bg-base-100 shadow-xl border border-gray-200">
                        <div className="card-body items-center text-center">
                            <div className="avatar">
                                <div className="w-20 rounded-full ring ring-cyan-400 ring-offset-base-100 ring-offset-2 mb-4">
                                    <img src={item.image} alt={item.name} />
                                </div>
                            </div>
                            <h3 className="font-bold text-lg text-cyan-500">{item.name}</h3>
                            <p className="text-sm text-gray-500 italic">{item.title}</p>
                            <p className="mt-4 text-gray-600">{item.quote}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default Testimonials;