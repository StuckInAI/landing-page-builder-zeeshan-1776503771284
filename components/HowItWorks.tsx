const steps = [
  {
    number: '01',
    title: 'Connect Your Repository',
    description: 'Import your project from GitHub, GitLab, or Bitbucket in seconds. We auto-detect your framework and configure everything.',
    color: 'text-sky-400',
    bg: 'bg-sky-500/10',
  },
  {
    number: '02',
    title: 'Configure Your Pipeline',
    description: 'Define build steps, environment variables, and deployment targets using our intuitive visual editor or YAML config.',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
  },
  {
    number: '03',
    title: 'Deploy with Confidence',
    description: 'Every push triggers your pipeline. Preview deployments for every PR, promote to production with a single click.',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-sky-400 uppercase tracking-widest mb-3">How It Works</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Up and running in minutes
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Three simple steps to go from idea to production-grade deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-12 left-1/3 right-1/3 h-px bg-gradient-to-r from-sky-500/50 via-violet-500/50 to-green-500/50" />

          {steps.map((step, index) => (
            <div key={step.number} className="relative flex flex-col items-center text-center">
              <div className={`relative z-10 w-24 h-24 rounded-2xl ${step.bg} flex items-center justify-center mb-6 border border-white/5`}>
                <span className={`text-3xl font-black ${step.color}`}>{step.number}</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="lg:hidden mt-8 w-px h-12 bg-gradient-to-b from-white/10 to-transparent" />
              )}
            </div>
          ))}
        </div>

        {/* Code example */}
        <div className="mt-20 rounded-2xl border border-white/10 bg-gray-900 overflow-hidden">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5 bg-gray-800/50">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="ml-2 text-sm text-gray-500 font-mono">nexus.config.yml</span>
          </div>
          <div className="p-6 font-mono text-sm">
            <div className="space-y-1">
              <p><span className="text-violet-400">name</span><span className="text-white">: my-app</span></p>
              <p><span className="text-violet-400">framework</span><span className="text-white">: nextjs</span></p>
              <p className="mt-2"><span className="text-sky-400">build</span><span className="text-white">:</span></p>
              <p className="pl-4"><span className="text-green-400">command</span><span className="text-white">: npm run build</span></p>
              <p className="pl-4"><span className="text-green-400">output</span><span className="text-white">: .next</span></p>
              <p className="mt-2"><span className="text-sky-400">deploy</span><span className="text-white">:</span></p>
              <p className="pl-4"><span className="text-green-400">regions</span><span className="text-white">: [us-east-1, eu-west-1, ap-southeast-1]</span></p>
              <p className="pl-4"><span className="text-green-400">autoscale</span><span className="text-white">: true</span></p>
              <p className="pl-4"><span className="text-green-400">preview_urls</span><span className="text-white">: true</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
