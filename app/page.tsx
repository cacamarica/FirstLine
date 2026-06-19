import Link from "next/link";

const features = [
  { icon: "🔍", title: "Auto-researches prospects", body: "Pulls from LinkedIn, company site, and recent news to find the perfect angle." },
  { icon: "✍️", title: "Writes in your voice", body: "Conversational, specific, never generic. Reads like a human wrote it." },
  { icon: "⚡", title: "Bulk in seconds", body: "Upload a 500-row CSV, get results streaming back row by row in under 2 minutes." },
  { icon: "📤", title: "Export & send", body: "Download as CSV or push directly to Instantly, Lemlist, or Smartlead." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <span className="font-bold text-lg tracking-tight">FirstLine</span>
        <div className="flex items-center gap-4">
          <Link href="/pricing" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">Pricing</Link>
          <Link href="/login" className="text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg transition-colors">
            Get started free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-block text-xs font-medium bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full mb-6">
          25 free credits · no credit card required
        </div>
        <h1 className="text-5xl font-bold tracking-tight mb-5 leading-tight">
          Cold outreach that actually<br />sounds human
        </h1>
        <p className="text-xl text-gray-500 mb-8 max-w-2xl mx-auto">
          Upload your lead list. FirstLine researches each prospect and writes a hyper-personalized opening line — in bulk, in seconds.
        </p>
        <div className="flex gap-3 justify-center">
          <Link href="/login" className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors">
            Try it free →
          </Link>
          <Link href="/pricing" className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
            See pricing
          </Link>
        </div>
      </section>

      {/* Demo preview */}
      <section className="max-w-4xl mx-auto px-6 mb-20">
        <div className="bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden">
          <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-gray-200" />
            <span className="w-3 h-3 rounded-full bg-gray-200" />
            <span className="w-3 h-3 rounded-full bg-gray-200" />
            <span className="text-xs text-gray-400 ml-2">firstline.app/app</span>
          </div>
          <div className="p-6 space-y-3">
            {[
              { name: "Sarah Chen · Stripe", line: "Noticed Stripe just launched Adaptive Pricing last month — curious how that's shifting the growth team's experiment velocity.", status: "done" },
              { name: "Marcus Rivera · Linear", line: "Saw Linear crossed 1M users and your team is hiring 3 more EMs — must be an interesting inflection point to be managing through.", status: "done" },
              { name: "Priya Nair · Figma", line: "Your talk at Config on design tokens was the clearest explanation I've heard of the designer–developer gap...", status: "processing" },
            ].map((row, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-medium text-indigo-600 shrink-0 mt-0.5">
                  {row.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-500 mb-0.5">{row.name}</p>
                  {row.status === "done" ? (
                    <p className="text-sm text-gray-800">{row.line}</p>
                  ) : (
                    <div className="flex gap-1 items-center mt-2">
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  )}
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${row.status === "done" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                  {row.status === "done" ? "Done" : "…"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((f) => (
            <div key={f.title} className="border border-gray-100 rounded-xl p-6">
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-gray-500">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-100 py-16 text-center">
        <h2 className="text-2xl font-bold mb-3">Start with 25 free credits</h2>
        <p className="text-gray-500 mb-6 text-sm">No credit card. Takes 30 seconds to sign up.</p>
        <Link href="/login" className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors">
          Get started free →
        </Link>
      </section>

      <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-400">
        © 2026 FirstLine · <Link href="/pricing" className="hover:text-gray-600">Pricing</Link>
      </footer>
    </div>
  );
}
