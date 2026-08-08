import { Star } from "lucide-react";

// The Data Array: Brand name updated and avatar colors unified
const testimonials = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "Freelance Designer",
        rating: 5,
        content: "FinTrack finally got me to ditch my messy Excel sheets. Connecting my bank accounts took seconds, and seeing my true cash flow has completely changed how I run my freelance business.",
        initials: "SJ",
        color: "bg-emerald-100 text-emerald-700"
    },
    {
        id: 2,
        name: "Marcus Thorne",
        role: "Small Business Owner",
        rating: 5,
        content: "The smart categorization is basically magic. I used to spend hours every Sunday tagging expenses. Now, the dashboard just tells me exactly where my money went. Worth every penny.",
        initials: "MT",
        color: "bg-zinc-100 text-zinc-700" // Neutral Zinc
    },
    {
        id: 3,
        name: "Elena Rodriguez",
        role: "Mother of two",
        rating: 4,
        content: "I love the custom savings goals. We set up a 'Family Vacation' tracker, and watching that progress bar fill up every month has made budgeting actually feel rewarding instead of stressful.",
        initials: "ER",
        color: "bg-teal-100 text-teal-700" // Soft Teal fits the green/wealth vibe
    }
];

export function TestimonialsSection() {
    return (
        // Changed bg to zinc-50 and removed the border-y to let it flow naturally
        <div className="py-24 bg-zinc-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h4 className="text-sm font-bold text-emerald-600 uppercase tracking-wide mb-3">
                        Wall of Love
                    </h4>
                    <h2 className="text-3xl font-extrabold text-zinc-900 sm:text-4xl tracking-tight">
                        Don't just take our word for it
                    </h2>
                    <p className="mt-4 text-lg text-zinc-600">
                        Join thousands of people who have taken control of their financial future.
                    </p>
                </div>

                {/* Reviews Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            // Applied Zinc borders and the premium hover lift/shadow
                            className="flex flex-col p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:-translate-y-1 transition-all duration-300"
                        >
                            {/* Dynamic Star Rating Logic */}
                            <div className="flex gap-1 mb-6">
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <Star
                                        key={index}
                                        // Changed empty stars to zinc-200
                                        className={`w-5 h-5 ${index < testimonial.rating
                                            ? "text-amber-400 fill-amber-400"
                                            : "text-zinc-200 fill-zinc-200"
                                            }`}
                                    />
                                ))}
                            </div>

                            {/* Review Content */}
                            <blockquote className="flex-1 text-zinc-600 leading-relaxed mb-8">
                                "{testimonial.content}"
                            </blockquote>

                            {/* User Profile */}
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${testimonial.color}`}>
                                    {testimonial.initials}
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-zinc-900 tracking-tight">{testimonial.name}</h4>
                                    <p className="text-sm text-zinc-500 font-medium">{testimonial.role}</p>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}