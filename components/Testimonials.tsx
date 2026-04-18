const testimonials = [
  {
    quote: "Nexus cut our deployment time from 45 minutes to under 2 minutes. It's genuinely the best DX I've experienced in 10 years of engineering.",
    name: 'Sarah Chen',
    title: 'CTO at Streamline',
    avatar: 'SC',
    color: 'bg-sky-500',
  },
  {
    quote: 'We scaled from 10k to 2M users in 3 months without a single outage. The autoscaling just works. I can finally sleep at night.',
    name: 'Marcus Johnson',
    title: 'Lead Engineer at GrowthLab',
    avatar: 'MJ',
    color: 'bg-violet-500',
  },
  {
    quote: "The collaboration features are incredible. Our team of 30 engineers ships faster than ever and we've reduced our infrastructure costs by 40%.",
    name: 'Priya Sharma',
    title: 'VP Engineering at Dataflow',
    avatar: 'PS',
    color: 'bg-green-500',
  },
  {
    quote: "I've tried every platform out there. Nexus is the only one that didn't make me want to quit my job. The UI is beautiful and it just works.",
    name: 'Alex Rivera',
    title: 'Founder at Buildfast',
    avatar: 'AR',
    color: 'bg-orange-500',
  },
  {
    quote: 'Enterprise security compliance used to take us weeks. With Nexus, we were SOC 2 ready in days. Game changer for our sales process.',
    name: 'Emma Wilson',
    title: 'Head of Platform at FinTechPro',
    avatar: 'EW',
    color: 'bg-pink-500',
  },
  {
    quote: 'The API-first approach meant we could integrate Nexus into our existing toolchain without disruption. Migration was painless.',
    name: 'David Kim',
    title: 'Staff Engineer at Cloudera',
    avatar: 'DK',
    color: 'bg-blue-500',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-sky-400 uppercase tracking-widest mb-3">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Loved by engineers worldwide
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            Don't take our word for it — hear from the teams already building with Nexus.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="break-inside-avoid rounded-2xl border border-white/10 bg-gray-900/60 p-6"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-xs font-bold text-white`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
