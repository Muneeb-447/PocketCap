import { 
  Wallet, 
  CalendarSearch, 
  Receipt, 
  TrendingUp, 
  ShieldCheck, 
  BellRing 
} from "lucide-react";

export function FeaturesGrid() {
  return (
    <div className="py-16 sm:py-24 bg-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <h4 className="text-xs sm:text-sm font-semibold text-emerald-600 uppercase tracking-wide mb-2">
            Capabilities
          </h4>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-900 leading-tight tracking-tight">
            Everything you need to 
            <span className="text-emerald-600 block mt-1">cap your pocket spend.</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
            Ditch the messy spreadsheets and mental math. PocketCap gives you absolute clarity over monthly filters, shared bills, and daily cash flow in one sleek dashboard.
          </p>
        </div>

        {/* Features Grid: 1 column on mobile, 2 columns on tablet, 3 columns on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          
          {/* Feature 1: Pocket Budgeting */}
          <div className="group p-6 sm:p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all shrink-0">
              <Wallet className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mb-2 sm:mb-3 tracking-tight">
              Dynamic Budget Caps
            </h3>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Set realistic monthly spending limits. Track remaining balances in real-time so you never run dry before the month ends.
            </p>
          </div>

          {/* Feature 2: Smart Monthly & Expense Filtering */}
          <div className="group p-6 sm:p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all shrink-0">
              <CalendarSearch className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mb-2 sm:mb-3 tracking-tight">
              Monthly & Category Filters
            </h3>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Filter spending by custom months, categories, or price ranges in a single click to audit past statements and track habits over time.
            </p>
          </div>

          {/* Feature 3: Split Room & Utility Bills */}
          <div className="group p-6 sm:p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all shrink-0">
              <Receipt className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mb-2 sm:mb-3 tracking-tight">
              Shared Bills & Dues
            </h3>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Split rent, Wi-Fi, utilities, and grocery bills with roommates. Keep a transparent record of who paid and what is still owed.
            </p>
          </div>

          {/* Feature 4: Visual Cash Flow Analytics */}
          <div className="group p-6 sm:p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all shrink-0">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mb-2 sm:mb-3 tracking-tight">
              Visual Spending Trends
            </h3>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Clean visual graphs show where your cash actually leaks—from late-night food orders to daily chai runs and recurring subscriptions.
            </p>
          </div>

          {/* Feature 5: Security & Privacy */}
          <div className="group p-6 sm:p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all shrink-0">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mb-2 sm:mb-3 tracking-tight">
              Encrypted & Private
            </h3>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Your personal expense data belongs to you. Built with strict authentication and encrypted database security with zero third-party ads.
            </p>
          </div>

          {/* Feature 6: Overspend Alerts */}
          <div className="group p-6 sm:p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all shrink-0">
              <BellRing className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-zinc-900 mb-2 sm:mb-3 tracking-tight">
              Threshold Warnings
            </h3>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Get visual warnings when your pocket balance drops below 20%, giving you time to rein in discretionary spending before month-end.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}