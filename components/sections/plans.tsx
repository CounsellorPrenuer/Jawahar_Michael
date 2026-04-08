"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";

type PlanFeature = {
  _key?: string;
  label: string;
  included: boolean;
};

type Plan = {
  _id: string;
  planType: "standard" | "premium";
  title: string;
  price: string;
  features?: PlanFeature[];
  ctaLabel: string;
  highlightPremium?: boolean;
};

type PlanCategory = {
  _id: string;
  title: string;
  audience?: string;
  plans?: Plan[];
};

const tabOrder = [
  "8–9 Students",
  "10–12 Students",
  "College Graduates",
  "Working Professionals"
] as const;

function CheckIcon() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sapphire/12 text-lg font-bold leading-none text-sapphire">
      ✓
    </span>
  );
}

function CrossIcon() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-lg font-bold leading-none text-slate-400">
      ×
    </span>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const isPremium = plan.planType === "premium" || plan.highlightPremium;

  return (
    <article
      className={[
        "relative overflow-hidden rounded-[2rem] border p-8 transition-all duration-300",
        isPremium
          ? "border-sapphire/30 bg-gradient-to-br from-[#0b1736] via-[#12285a] to-[#5a39c9] text-white shadow-[0_30px_80px_rgba(37,99,235,0.28)] lg:-translate-y-2"
          : "border-slate-200 bg-white text-midnight shadow-[0_22px_60px_rgba(15,23,42,0.08)]"
      ].join(" ")}
    >
      {isPremium ? (
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-sapphire to-violet-400" />
      ) : null}
      <p
        className={[
          "text-xs font-semibold uppercase tracking-[0.35em]",
          isPremium ? "text-blue-100" : "text-sapphire"
        ].join(" ")}
      >
        {plan.planType}
      </p>
      <h3 className="mt-5 text-3xl font-semibold tracking-tight">{plan.title}</h3>
      <p className={["mt-6 text-5xl font-semibold tracking-tight", isPremium ? "text-white" : "text-midnight"].join(" ")}>
        {plan.price}
      </p>
      <ul className="mt-8 space-y-4">
        {plan.features?.map((feature) => (
          <li key={feature._key ?? feature.label} className="flex items-start gap-3">
            {feature.included ? <CheckIcon /> : <CrossIcon />}
            <span
              className={[
                "pt-1 text-sm leading-7",
                feature.included
                  ? isPremium
                    ? "text-blue-50"
                    : "text-slate-700"
                  : isPremium
                    ? "text-blue-200/60 line-through"
                    : "text-slate-400 line-through"
              ].join(" ")}
            >
              {feature.label}
            </span>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className={[
          "mt-10 inline-flex w-full items-center justify-center rounded-full px-5 py-4 text-sm font-semibold transition",
          isPremium
            ? "bg-white text-midnight hover:bg-blue-50"
            : "bg-midnight text-white hover:bg-sapphire"
        ].join(" ")}
      >
        {plan.ctaLabel}
      </a>
    </article>
  );
}

export function PlansSection({ categories }: { categories?: PlanCategory[] }) {
  const orderedCategories = useMemo(() => {
    if (!categories?.length) {
      return [];
    }

    const map = new Map(categories.map((category) => [category.title, category]));
    return tabOrder
      .map((title) => map.get(title))
      .filter((category): category is PlanCategory => Boolean(category));
  }, [categories]);

  const [activeTab, setActiveTab] = useState(orderedCategories[0]?.title ?? tabOrder[0]);

  const activeCategory =
    orderedCategories.find((category) => category.title === activeTab) ?? orderedCategories[0];

  const standardPlan = activeCategory?.plans?.find((plan) => plan.planType === "standard");
  const premiumPlan = activeCategory?.plans?.find((plan) => plan.planType === "premium");

  return (
    <section id="plans" className="py-20">
      <div className="container-shell">
        <span className="section-kicker">Mentoria Plans</span>
        <h2 className="section-title">A modern pricing experience tailored to each learner stage.</h2>
        <p className="section-copy">
          Choose a category, compare Standard and Premium side by side, and move forward with the plan that fits best.
        </p>

        {!orderedCategories.length ? (
          <div className="mt-12">
            <EmptyState title="Plans are missing" message="Seed the plan categories and plans in Sanity to show pricing here." />
          </div>
        ) : (
          <div className="mt-12">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-3 shadow-[0_18px_50px_rgba(15,23,42,0.07)]">
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {orderedCategories.map((category) => {
                  const isActive = category.title === activeTab;

                  return (
                    <button
                      key={category._id}
                      type="button"
                      onClick={() => setActiveTab(category.title)}
                      className={[
                        "rounded-[1.25rem] px-5 py-4 text-sm font-semibold transition-all duration-300",
                        isActive
                          ? "bg-gradient-to-r from-sapphire to-iris text-white shadow-[0_16px_36px_rgba(37,99,235,0.25)]"
                          : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-midnight"
                      ].join(" ")}
                    >
                      {category.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 rounded-[2.25rem] bg-gradient-to-br from-slate-50 to-[#edf4ff] p-4 sm:p-6">
              <div className="grid gap-6 lg:grid-cols-2">
                {standardPlan ? (
                  <div className="animate-[fadeUp_0.35s_ease-out_both]">
                    <PlanCard plan={standardPlan} />
                  </div>
                ) : (
                  <EmptyState title="Standard plan missing" message="Add the Standard plan for this category in Sanity." />
                )}

                {premiumPlan ? (
                  <div className="animate-[fadeUp_0.45s_ease-out_both]">
                    <PlanCard plan={premiumPlan} />
                  </div>
                ) : (
                  <EmptyState title="Premium plan missing" message="Add the Premium plan for this category in Sanity." />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
