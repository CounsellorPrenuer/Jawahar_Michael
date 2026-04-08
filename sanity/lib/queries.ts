import groq from "groq";

export const homePageQuery = groq`
{
  "brand": *[_type == "brand"][0]{
    name,
    logoText,
    logo,
    tagline,
    navLinks,
    ctaLabel,
    whyChooseUs
  },
  "about": *[_type == "about"][0]{
    title,
    intro,
    beliefs,
    methodology,
    expertise,
    audiences,
    mission
  },
  "approach": *[_type == "approach"] | order(order asc){
    _id,
    title,
    order,
    items
  },
  "services": *[_type == "service"] | order(order asc){
    _id,
    title,
    description,
    order
  },
  "founder": *[_type == "founder"][0]{
    name,
    role,
    bio,
    image
  },
  "planCategories": *[_type == "planCategory"] | order(order asc){
    _id,
    title,
    audience,
    order,
    "plans": *[_type == "plan" && references(^._id)] | order(order asc){
      _id,
      planType,
      title,
      price,
      features[]{
        _key,
        label,
        included
      },
      ctaLabel,
      highlightPremium,
      order
    }
  },
  "customServices": *[_type == "customService"] | order(order asc){
    _id,
    title,
    price,
    description,
    icon,
    ctaLink,
    order
  },
  "testimonials": *[_type == "testimonial"] | order(order asc){
    _id,
    quote,
    author,
    order
  },
  "contact": *[_type == "contact"][0]{
    heading,
    subtext,
    phone,
    email,
    addressLines,
    linkedin,
    impactMetrics
  }
}
`;
