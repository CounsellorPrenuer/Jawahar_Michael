type HeroProps = {
  brandName?: string;
  tagline?: string;
  whyChooseUs?: string[];
};

export function Hero({ brandName, tagline, whyChooseUs }: HeroProps) {
  return (
    <section id="home" className="overflow-hidden bg-hero pb-16 pt-12 sm:pb-24 sm:pt-20">
      <div className="container-shell grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="animate-fadeUp">
          <span className="section-kicker">Career Strategy</span>
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-tight tracking-tight text-midnight sm:text-6xl">
            {brandName ?? "Xpocareers"}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-9 text-slate-600">
            {tagline ?? "Content coming soon from Sanity CMS."}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#plans"
              className="rounded-full bg-sapphire px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-iris"
            >
              Explore Plans
            </a>
            <a
              href="#services"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-sapphire hover:text-sapphire"
            >
              View Services
            </a>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {whyChooseUs?.length ? (
              whyChooseUs.map((item) => (
                <div key={item} className="panel px-5 py-4 text-sm font-medium text-slate-700">
                  {item}
                </div>
              ))
            ) : (
              <div className="panel px-5 py-4 text-sm text-slate-500">
                Why choose us points will appear here after seeding.
              </div>
            )}
          </div>
        </div>
        <div className="animate-float">
          <div className="panel relative overflow-hidden p-8">
            <div className="absolute inset-x-8 top-8 h-32 rounded-full bg-gradient-to-r from-sapphire/20 via-transparent to-iris/20 blur-3xl" />
            <div className="relative grid gap-5">
              {[
                "Self-discovery through structured assessments",
                "Practical career mapping with hiring insights",
                "Actionable plans for students and professionals"
              ].map((point, index) => (
                <div key={point} className="rounded-3xl border border-slate-200 bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sapphire">
                    0{index + 1}
                  </p>
                  <p className="mt-3 text-base font-medium leading-7 text-midnight">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
