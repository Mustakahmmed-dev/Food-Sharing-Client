
const faqs = [
    {
        question: "How does the food donation process work?",
        answer: "Once a donor submits a food post, our team verifies it. Then recipients can request the food and arrange for pickup or delivery as agreed."
    },
    {
        question: "Is there any cost involved for donors or recipients?",
        answer: "No, our platform is completely free for both donors and recipients. We believe in community support without financial burden."
    },
    {
        question: "How do I know the food is safe?",
        answer: "We encourage donors to provide proper packaging and expiry dates. Our guidelines also help ensure food quality and safety for everyone."
    },
    {
        question: "Can I update or cancel a donation after posting?",
        answer: "Yes, you can update or delete your donation post anytime by visiting your dashboard and managing your posts."
    },
    {
        question: "How do I get involved as a volunteer?",
        answer: "You can sign up as a volunteer through the 'Get Involved' page. We'll reach out to you with opportunities based on your interest and location."
    }
];

const FrequentlyAskedQuestion = () => {
    return (
        <div className="my-16 px-4 md:px-10 max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-cyan-600 mb-4">Frequently Asked Questions</h2>
            <p className="text-center text-gray-500 mb-10 max-w-xl mx-auto">
                Have questions? We’re here to help. Check out some of the most common queries we get.
            </p>

            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className="collapse collapse-plus bg-base-100 border border-gray-200 shadow-sm rounded-xl">
                        <input type="checkbox" className="peer" />
                        <div className="collapse-title text-lg font-semibold text-cyan-600 peer-checked:text-cyan-700">
                            {faq.question}
                        </div>
                        <div className="collapse-content text-gray-600">
                            <p>{faq.answer}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default FrequentlyAskedQuestion;