import { EmptyState } from "@/components/ui/empty-state";

type ApproachStep = {
  _id: string;
  title: string;
  items?: string[];
  order: number;
};

export function ApproachSection({ steps }: { steps?: ApproachStep[] }) {
  return (
    <section className="bg-slate-50 py-20">
      <div className="container-shell">
        <span className="section-kicker">Our Approach</span>
        <h2 className="section-title">A four-step framework built for clarity.</h2>
        <p className="section-copy">
          Every stage is powered by structured discovery, career-market context, and practical next steps.
        </p>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {steps?.length ? (
            steps.map((step) => (
              <div key={step._id} className="panel p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sapphire">
                  Step {step.order}
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-midnight">{step.title}</h3>
                <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-600">
                  {step.items?.map((item) => (
                    <li key={item} className="rounded-2xl bg-skyglass px-4 py-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <EmptyState title="Approach content missing" message="Seed the approach documents in Sanity to display the framework." />
          )}
        </div>
      </div>
    </section>
  );
}
