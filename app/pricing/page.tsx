import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "$99",
    credits: "500",
    period: "/mo",
    features: ["500 personalized first lines/mo", "CSV upload & export", "Company + LinkedIn research", "Email support"],
    cta: "Get started",
    highlight: false,
  },
  {
    name: "Growth",
    price: "$249",
    credits: "2,000",
    period: "/mo",
    features: ["2,000 personalized first lines/mo", "CSV upload & export", "Company + LinkedIn research", "Push to Instantly / Lemlist", "Priority support"],
    cta: "Get started",
    highlight: true,
  },
  {
    name: "Scale",
    price: "$599",
    credits: "6,000",
    period: "/mo",
    features: ["6,000 personalized first lines/mo", "Everything in Growth", "API access", "Dedicated onboarding"],
    cta: "Get started",
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Link href="/" className="text-2xl font-bold tracking-tight">FirstLine</Link>
          <h1 className="text-3xl font-bold mt-6 mb-3">Simple, usage-based pricing</h1>
          <p className="text-gray-500">One credit = one hyper-personalized first line. New signups get 25 free credits.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-2xl p-6 border ${plan.highlight ? "border-indigo-400 ring-2 ring-indigo-200" : "border-gray-200"}`}
            >
              {plan.highlight && (
                <div className="text-xs font-medium text-indigo-600 bg-indigo-50 inline-block px-2 py-0.5 rounded-full mb-3">Most popular</div>
              )}
              <h2 className="text-base font-semibold mb-1">{plan.name}</h2>
              <div className="flex items-baseline gap-0.5 mb-1">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-gray-400 text-sm">{plan.period}</span>
              </div>
              <p className="text-xs text-gray-400 mb-5">{plan.credits} credits included</p>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 mt-0.5">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className={`block text-center py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  plan.highlight
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-8">
          All plans include a 7-day money-back guarantee. Cancel anytime.
        </p>
      </div>
    </div>
  );
}
