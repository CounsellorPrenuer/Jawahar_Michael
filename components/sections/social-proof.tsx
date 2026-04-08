import { EmptyState } from "@/components/ui/empty-state";

type Testimonial = {
  _id: string;
  quote: string;
  author: string;
};

export function SocialProofSection({
  testimonials,
  impactMetrics
}: {
  testimonials?: Testimonial[];
  impactMetrics?: string[];
}) {
  return (
    <section className="py-20">
      <div className="container-shell grid gap-10 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <span className="section-kicker">Social Proof</span>
          <h2 className="section-title">Trusted guidance grounded in real outcomes.</h2>
          <div className="mt-10 grid gap-6">
            {testimonials?.length ? (
              testimonials.map((testimonial) => (
                <blockquote key={testimonial._id} className="panel p-8">
                  <p className="text-lg leading-8 text-slate-700">“{testimonial.quote}”</p>
                  <footer className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-sapphire">
                    {testimonial.author}
                  </footer>
                </blockquote>
              ))
            ) : (
              <EmptyState title="Testimonials not found" message="Seed the testimonial collection in Sanity to show social proof here." />
            )}
          </div>
        </div>
        <div className="panel bg-gradient-to-br from-midnight to-sapphire p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-100">Impact</p>
          <div className="mt-8 grid gap-4">
            {impactMetrics?.length ? (
              impactMetrics.map((metric) => (
                <div key={metric} className="rounded-3xl bg-white/10 px-5 py-5 text-lg font-medium">
                  {metric}
                </div>
              ))
            ) : (
              <p className="rounded-3xl bg-white/10 px-5 py-5 text-sm text-blue-50">
                Impact metrics can be managed in the contact document.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
