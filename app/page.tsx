export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16 flex flex-col gap-20">

      {/* Hero */}
      <section className="flex flex-col items-center text-center gap-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-1 rounded-full">
          Browser Extension
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
          Never Lose a Form Again
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl">
          FormRescuer auto-saves every keystroke in your browser forms and instantly restores your work after crashes, accidental tab closures, or navigation slip-ups.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="mt-2 inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get FormRescuer — $9/mo
        </a>
        <p className="text-sm text-[#8b949e]">Works on Chrome &amp; Edge · Cancel anytime</p>

        <div className="w-full mt-6 bg-[#161b22] border border-[#30363d] rounded-xl p-6 flex flex-col sm:flex-row gap-6 text-left">
          {[
            { icon: "💾", title: "Continuous Auto-save", desc: "Every input saved to local storage as you type — zero configuration needed." },
            { icon: "⚡", title: "Instant Restore", desc: "Reopen a tab and your form data is right where you left it." },
            { icon: "🔒", title: "Private by Default", desc: "All data stays in your browser. Nothing is sent to any server." }
          ].map((f) => (
            <div key={f.title} className="flex-1 flex flex-col gap-2">
              <span className="text-2xl">{f.icon}</span>
              <h3 className="font-semibold text-white text-sm">{f.title}</h3>
              <p className="text-xs text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="flex flex-col items-center gap-6" id="pricing">
        <h2 className="text-2xl font-bold text-white">Simple Pricing</h2>
        <div className="w-full max-w-sm bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 flex flex-col gap-5">
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-white">$9</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <p className="text-sm text-[#8b949e]">Everything you need to protect your form work.</p>
          <ul className="flex flex-col gap-3 text-sm">
            {[
              "Unlimited form monitoring",
              "Cross-tab sync via Chrome APIs",
              "30-day draft history",
              "Web dashboard",
              "Priority support",
              "Cancel anytime"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="mt-2 text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Start Saving Forms Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="flex flex-col gap-6" id="faq">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              q: "Which browsers are supported?",
              a: "FormRescuer works on Google Chrome and Microsoft Edge (any Chromium-based browser). Firefox support is on the roadmap."
            },
            {
              q: "Is my form data sent to your servers?",
              a: "No. All draft data is stored locally in your browser using Chrome's storage APIs. Your data never leaves your device."
            },
            {
              q: "How do I cancel my subscription?",
              a: "You can cancel anytime from your Lemon Squeezy customer portal. You'll keep access until the end of your billing period."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 flex flex-col gap-2">
              <h3 className="font-semibold text-white text-sm">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pt-4 border-t border-[#30363d]">
        © {new Date().getFullYear()} FormRescuer. All rights reserved.
      </footer>
    </main>
  )
}
