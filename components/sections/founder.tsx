import Image from "next/image";
import type { Image as SanityImage, PortableTextBlock } from "sanity";
import { RichText } from "@/components/portable-text";
import { EmptyState } from "@/components/ui/empty-state";
import { urlFor } from "@/sanity/lib/image";

type FounderProps = {
  name?: string;
  role?: string;
  bio?: PortableTextBlock[];
  image?: SanityImage;
};

export function FounderSection({ name, role, bio, image }: FounderProps) {
  if (!name) {
    return (
      <section className="bg-slate-50 py-20">
        <div className="container-shell">
          <EmptyState title="Founder profile pending" message="Add the founder document in Sanity to populate this section." />
        </div>
      </section>
    );
  }

  const imageUrl = image ? urlFor(image).width(720).height(880).fit("crop").url() : null;

  return (
    <section className="bg-slate-50 py-20">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-center">
        <div className="panel overflow-hidden p-4">
          {imageUrl ? (
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
              <Image src={imageUrl} alt={name} fill className="object-cover" />
            </div>
          ) : (
            <div className="flex aspect-[4/5] items-center justify-center rounded-[28px] bg-skyglass text-sm text-slate-500">
              Founder image can be uploaded in Sanity.
            </div>
          )}
        </div>
        <div>
          <span className="section-kicker">Founder</span>
          <h2 className="section-title">{name}</h2>
          {role ? <p className="mt-4 text-lg font-medium text-sapphire">{role}</p> : null}
          <div className="mt-8 space-y-5">
            {bio ? (
              <RichText value={bio} />
            ) : (
              <p className="text-base leading-8 text-slate-600">Founder bio will appear here after it is added to Sanity.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
