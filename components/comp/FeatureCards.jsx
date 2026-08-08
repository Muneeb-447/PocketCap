import { 
  CreditCard, 
  PieChart, 
  LineChart, 
  Target, 
  ShieldCheck, 
  Bell 
} from "lucide-react";

export function FeaturesGrid() {
  return (
    <div className="py-24 bg-zinc-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
            <h4 className="text-sm font-semibold text-emerald-600 uppercase tracking-wide mb-2">Capabilities</h4>
          <h2 className="text-3xl font-extrabold text-zinc-900 sm:text-4xl leading-normal tracking-tight">
            Everything you need to 
            <span className="text-emerald-600 block mt-1">master your money.</span>
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Ditch the messy spreadsheets. FinTrack gives you absolute clarity over your income, expenses, and savings goals in one powerful dashboard.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Feature 1 */}
          <div className="group p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3 tracking-tight">All Accounts in One Place</h3>
            <p className="text-zinc-600 leading-relaxed">
              Connect your debit cards, credit cards, and cash wallets. See your total net worth and cash flow without logging into five different banking apps.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all">
              <PieChart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3 tracking-tight">Smart Categorization</h3>
            <p className="text-zinc-600 leading-relaxed">
              Our system automatically tags your transactions. Instantly see exactly how much you are spending on groceries, hostel mess dues, dining out, and subscriptions.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all">
              <LineChart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3 tracking-tight">Visual Spending Trends</h3>
            <p className="text-zinc-600 leading-relaxed">
              Beautiful, interactive charts do the heavy lifting for you. Spot spending leaks quickly and compare your current month to your historical averages.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="group p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3 tracking-tight">Custom Savings Goals</h3>
            <p className="text-zinc-600 leading-relaxed">
              Whether it is an emergency fund, a new laptop, or a road trip, set specific targets and watch your progress bar fill up as you save.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="group p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3 tracking-tight">Bank-Grade Security</h3>
            <p className="text-zinc-600 leading-relaxed">
              Your data is encrypted with AES-256 standards. We cannot move your money, and we never sell your personal financial data to third parties.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="group p-8 rounded-2xl bg-white shadow-sm border border-zinc-200 hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all">
              <Bell className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3 tracking-tight">Smart Budget Alerts</h3>
            <p className="text-zinc-600 leading-relaxed">
              Set limits for specific categories like dining or shopping. Get notified before you overspend so you can make adjustments in real-time.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}