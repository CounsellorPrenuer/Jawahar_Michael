import Image from "next/image";
import type { Image as SanityImage } from "sanity";
import { EmptyState } from "@/components/ui/empty-state";
import { urlFor } from "@/sanity/lib/image";

type CustomService = {
  _id: string;
  title: string;
  price: string;
  description?: string;
  icon?: SanityImage;
  ctaLink: string;
};

function FallbackIcon({ title }: { title: string }) {
  const initials = title
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sapphire to-iris text-sm font-semibold tracking-[0.2em] text-white shadow-[0_14px_28px_rgba(37,99,235,0.28)]">
      {initials}
    </div>
  );
}

export function CustomServicesSection({ services }: { services?: CustomService[] }) {
  return (
    <section className="bg-slate-50 py-20">
      <div className="container-shell">
        <span className="section-kicker">Custom Services</span>
        <h2 className="section-title max-w-2xl">Specialized support for applications, profiles, and planning.</h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services?.length ? (
            services.map((service) => {
              const iconUrl = service.icon
                ? urlFor(service.icon).width(112).height(112).fit("crop").url()
                : null;

              return (
                <article
                  key={service._id}
                  className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-[0_20px_50px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_65px_rgba(37,99,235,0.14)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    {iconUrl ? (
                      <div className="relative h-14 w-14 overflow-hidden rounded-2xl">
                        <Image src={iconUrl} alt={service.title} fill className="object-cover" />
                      </div>
                    ) : (
                      <FallbackIcon title={service.title} />
                    )}
                    <span className="rounded-full bg-sapphire/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-sapphire">
                      Service
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold leading-8 text-midnight">{service.title}</h3>
                  <p className="mt-4 text-2xl font-semibold tracking-tight text-sapphire">{service.price}</p>
                  <p className="mt-4 h-[4.5rem] overflow-hidden text-sm leading-6 text-slate-600">
                    {service.description?.trim() || "Add a CMS description for this custom service when ready."}
                  </p>

                  <a
                    href={service.ctaLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-midnight px-5 py-3 text-sm font-semibold text-white transition hover:bg-sapphire"
                  >
                    BUY NOW
                  </a>
                </article>
              );
            })
          ) : (
            <div className="md:col-span-2 xl:col-span-3">
              <EmptyState title="Custom services are empty" message="Seed the custom service entries in Sanity to populate this section." />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
