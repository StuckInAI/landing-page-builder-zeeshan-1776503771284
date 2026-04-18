export default function CTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-3xl bg-gradient-to-br from-sky-500 to-blue-600 p-12 text-center overflow-hidden">
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
              Ready to ship faster?
            </h2>
            <p className="text-sky-100 text-lg max-w-xl mx-auto mb-8">
              Join 12,000+ engineers who trust Nexus to deploy their most critical applications. Start free, no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-sky-600 font-bold text-base hover:bg-sky-50 transition-all duration-200 shadow-lg"
              >
                Get started for free
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/40 text-white font-bold text-base hover:border-white/70 hover:bg-white/10 transition-all duration-200"
              >
                Talk to sales
              </a>
            </div>
            <p className="mt-6 text-sky-200 text-sm">
              Free forever • No credit card • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
