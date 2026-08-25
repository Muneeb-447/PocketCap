// components/FAQSection.jsx
const faqs = [
    {
        q: "Is PocketCap completely free to use?",
        a: "Yes. All core budgeting tools, monthly filtering, and expense-capping features are 100% free with no hidden paywalls."
    },
    {
        q: "What will I benefit from using PocketCap?",
        a: "You get total control over your cash flow: prevent end-of-month budget crunches, eliminate mental math, track exact spending leaks, and easily split shared bills in seconds."
    },
    {
        q: "Do I need to connect my bank account?",
        a: "No. PocketCap is designed for fast, frictionless manual logging and monthly caps—giving you full control without exposing banking credentials."
    },
    {
        q: "Is my personal financial data private?",
        a: "Yes. Your logs are tied strictly to your secure authenticated account and are never tracked, monetized, or shared with third parties."
    }
];

export function FAQsection() {
    return (
        <div className="py-16 sm:py-24 bg-zinc-100">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h4 className="text-xs sm:text-sm font-semibold text-emerald-600 uppercase tracking-wide mb-2">FAQ</h4>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-900 tracking-tight">
                        Frequently Asked Questions
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {faqs.map((faq, i) => (
                        <div key={i} className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-sm">
                            <h3 className="text-base font-bold text-zinc-900 mb-2">{faq.q}</h3>
                            <p className="text-sm text-zinc-600 leading-relaxed">{faq.a}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}