export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-400 text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          Now in public beta — Try it free
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          Build Faster.{' '}
          <span className="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
            Scale Smarter.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Nexus is the all-in-one platform for modern engineering teams. Ship with confidence, collaborate in real-time, and scale to millions — without the headache.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-sky-500/25 hover:shadow-sky-400/30"
          >
            Start for free
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold text-base transition-all duration-200"
          >
            <svg className="w-5 h-5 text-sky-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch demo
          </a>
        </div>

        {/* Social Proof */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500">
          <div className="flex -space-x-2">
            {['bg-sky-500', 'bg-blue-500', 'bg-indigo-500', 'bg-violet-500', 'bg-purple-500'].map((color, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full border-2 border-gray-950 ${color} flex items-center justify-center text-xs text-white font-bold`}
              >
                {String.fromCharCode(65 + i)}
              </div>
            ))}
          </div>
          <p>
            <span className="text-white font-semibold">12,000+</span> engineers already building on Nexus
          </p>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-16 relative">
          <div className="absolute -inset-4 bg-gradient-to-b from-sky-500/20 to-transparent rounded-2xl blur-xl" />
          <div className="relative rounded-2xl border border-white/10 bg-gray-900 overflow-hidden shadow-2xl">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-gray-800/50">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <div className="ml-4 flex-1 bg-gray-700/50 rounded-md h-5 max-w-xs" />
            </div>
            {/* Dashboard content */}
            <div className="p-6 grid grid-cols-3 gap-4">
              {[
                { label: 'Deployments', value: '1,284', color: 'text-sky-400', bg: 'bg-sky-500/10' },
                { label: 'Uptime', value: '99.98%', color: 'text-green-400', bg: 'bg-green-500/10' },
                { label: 'Team Members', value: '48', color: 'text-violet-400', bg: 'bg-violet-500/10' },
              ].map((stat) => (
                <div key={stat.label} className={`rounded-xl ${stat.bg} p-4`}>
                  <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
              ))}
              <div className="col-span-3 bg-gray-800/50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-gray-400">Recent Deployments</p>
                  <span className="text-xs text-sky-400 bg-sky-400/10 px-2 py-0.5 rounded-full">Live</span>
                </div>
                <div className="space-y-2">
                  {[
                    { name: 'api-service', status: 'Deployed', time: '2m ago', ok: true },
                    { name: 'frontend-v2', status: 'Deployed', time: '15m ago', ok: true },
                    { name: 'auth-service', status: 'Building', time: 'Just now', ok: false },
                  ].map((dep) => (
                    <div key={dep.name} className="flex items-center justify-between text-sm">
                      <span className="text-gray-300 font-mono">{dep.name}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs ${dep.ok ? 'text-green-400' : 'text-yellow-400'}`}>{dep.status}</span>
                        <span className="text-gray-600 text-xs">{dep.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
