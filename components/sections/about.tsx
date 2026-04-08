import { EmptyState } from "@/components/ui/empty-state";

type AboutProps = {
  title?: string;
  intro?: string;
  beliefs?: string;
  methodology?: string;
  expertise?: string;
  audiences?: string[];
  mission?: string;
};

export function AboutSection(props: AboutProps) {
  if (!props.title) {
    return (
      <section id="about" className="py-20">
        <div className="container-shell">
          <EmptyState title="About section pending" message="Seed the about document in Sanity to populate this section." />
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="py-20">
      <div className="container-shell grid gap-10 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <span className="section-kicker">About Xpocareers</span>
          <h2 className="section-title">{props.title}</h2>
          <div className="section-copy space-y-5">
            <p>{props.intro}</p>
            <p>{props.beliefs}</p>
            <p>{props.methodology}</p>
            <p>{props.expertise}</p>
          </div>
        </div>
        <div className="panel p-8">
          <h3 className="text-xl font-semibold text-midnight">Who We Work With</h3>
          <div className="mt-6 grid gap-4">
            {props.audiences?.map((audience) => (
              <div key={audience} className="rounded-3xl bg-skyglass px-5 py-4 text-sm font-medium text-slate-700">
                {audience}
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-3xl bg-gradient-to-br from-midnight to-sapphire p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-100">Mission</p>
            <p className="mt-4 text-lg leading-8">{props.mission}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
