import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "sanity";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-base leading-8 text-slate-600">{children}</p>
    )
  }
};

export function RichText({ value }: { value: PortableTextBlock | PortableTextBlock[] }) {
  return <PortableText value={value} components={components} />;
}
