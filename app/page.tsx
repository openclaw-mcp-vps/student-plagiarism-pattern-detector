export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          AI-Powered Detection
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Detect Subtle Plagiarism<br />
          <span className="text-[#58a6ff]">Before It Slips Through</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Advanced pattern analysis catches paraphrasing, AI-generated content, and structural copying that basic tools miss. Built for educators and institutions.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Detecting – $15/mo
        </a>
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          {[
            ["98%", "Detection Accuracy"],
            ["3 Algorithms", "Running in Parallel"],
            ["< 30s", "Per Document"]
          ].map(([stat, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-[#58a6ff] font-bold text-xl">{stat}</div>
              <div className="text-[#8b949e] text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">PRO PLAN</div>
          <div className="text-4xl font-bold text-white mb-1">$15<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to catch academic dishonesty</p>
          <ul className="space-y-3 mb-8">
            {[
              "Unlimited document uploads",
              "Paraphrasing detection engine",
              "AI-generated content scanner",
              "Structural pattern analysis",
              "Detailed PDF reports",
              "Priority email support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How is this different from Turnitin?",
              a: "PlagiaGuard uses three parallel algorithms specifically tuned for paraphrasing and AI-generated text — patterns that traditional similarity checkers routinely miss."
            },
            {
              q: "What file formats are supported?",
              a: "We support PDF, DOCX, TXT, and plain text paste. Documents are processed in under 30 seconds and results are available immediately."
            },
            {
              q: "Is student data kept private?",
              a: "All documents are encrypted in transit and at rest. We never store raw document content after analysis is complete, and we are fully FERPA-compliant."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} PlagiaGuard. Built for academic integrity.
      </footer>
    </main>
  );
}
