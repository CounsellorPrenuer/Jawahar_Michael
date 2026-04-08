import { EmptyState } from "@/components/ui/empty-state";

type ServiceItem = {
  _id: string;
  title: string;
  description?: string;
};

export function ServicesSection({ services }: { services?: ServiceItem[] }) {
  return (
    <section id="services" className="py-20">
      <div className="container-shell">
        <span className="section-kicker">Services</span>
        <h2 className="section-title">Career support designed for real decisions.</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services?.length ? (
            services.map((service) => (
              <article key={service._id} className="panel flex h-full flex-col p-8">
                <h3 className="text-xl font-semibold text-midnight">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {service.description?.trim() || "Detailed CMS copy can be added for this service."}
                </p>
              </article>
            ))
          ) : (
            <div className="md:col-span-2 xl:col-span-3">
              <EmptyState title="Services are empty" message="Seed the service collection in Sanity to render this section." />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
