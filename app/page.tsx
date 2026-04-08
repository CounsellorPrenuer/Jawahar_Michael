import { AboutSection } from "@/components/sections/about";
import { ApproachSection } from "@/components/sections/approach";
import { ContactSection } from "@/components/sections/contact";
import { CustomServicesSection } from "@/components/sections/custom-services";
import { Footer } from "@/components/sections/footer";
import { FounderSection } from "@/components/sections/founder";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/sections/navbar";
import { PlansSection } from "@/components/sections/plans";
import { ServicesSection } from "@/components/sections/services";
import { SocialProofSection } from "@/components/sections/social-proof";
import { sanityClient } from "@/sanity/lib/client";
import { homePageQuery } from "@/sanity/lib/queries";
import type { Image as SanityImage, PortableTextBlock } from "sanity";

type HomePageData = {
  brand?: {
    name?: string;
    logoText?: string;
    logo?: SanityImage;
    tagline?: string;
    navLinks?: { label: string; href: string }[];
    ctaLabel?: string;
    whyChooseUs?: string[];
  };
  about?: {
    title?: string;
    intro?: string;
    beliefs?: string;
    methodology?: string;
    expertise?: string;
    audiences?: string[];
    mission?: string;
  };
  approach?: { _id: string; title: string; items?: string[]; order: number }[];
  services?: { _id: string; title: string; description?: string; order: number }[];
  founder?: {
    name?: string;
    role?: string;
    bio?: PortableTextBlock[];
    image?: SanityImage;
  };
  planCategories?: {
    _id: string;
    title: string;
    audience?: string;
    plans?: {
      _id: string;
      planType: "standard" | "premium";
      title: string;
      price: string;
      features?: {
        _key?: string;
        label: string;
        included: boolean;
      }[];
      ctaLabel: string;
      highlightPremium?: boolean;
      order: number;
    }[];
  }[];
  customServices?: {
    _id: string;
    title: string;
    price: string;
    description?: string;
    icon?: SanityImage;
    ctaLink: string;
    order: number;
  }[];
  testimonials?: { _id: string; quote: string; author: string; order: number }[];
  contact?: {
    heading?: string;
    subtext?: string;
    phone?: string;
    email?: string;
    addressLines?: string[];
    linkedin?: string;
    impactMetrics?: string[];
  };
};

async function getHomePageData() {
  try {
    return await sanityClient.fetch<HomePageData>(homePageQuery);
  } catch {
    return {};
  }
}

export default async function HomePage() {
  const data = await getHomePageData();

  return (
    <main className="min-h-screen bg-white">
      <Navbar
        logoText={data.brand?.logoText}
        logo={data.brand?.logo}
        navLinks={data.brand?.navLinks}
        ctaLabel={data.brand?.ctaLabel}
      />
      <Hero
        brandName={data.brand?.name}
        tagline={data.brand?.tagline}
        whyChooseUs={data.brand?.whyChooseUs}
      />
      <AboutSection {...data.about} />
      <FounderSection
        name={data.founder?.name}
        role={data.founder?.role}
        bio={data.founder?.bio}
        image={data.founder?.image}
      />
      <ApproachSection steps={data.approach} />
      <ServicesSection services={data.services} />
      <PlansSection categories={data.planCategories} />
      <CustomServicesSection services={data.customServices} />
      <SocialProofSection
        testimonials={data.testimonials}
        impactMetrics={data.contact?.impactMetrics}
      />
      <ContactSection
        heading={data.contact?.heading}
        subtext={data.contact?.subtext}
        phone={data.contact?.phone}
        email={data.contact?.email}
        addressLines={data.contact?.addressLines}
        linkedin={data.contact?.linkedin}
        serviceOptions={[
          ...(data.services?.map((service) => service.title) ?? []),
          ...(data.customServices?.map((service) => service.title) ?? [])
        ]}
      />
      <Footer brandName={data.brand?.name} />
    </main>
  );
}
