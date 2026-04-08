type FooterProps = {
  brandName?: string;
};

export function Footer({ brandName }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="container-shell flex flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 sm:flex-row sm:text-left">
        <p>{brandName ?? "Xpocareers"}.</p>
        <p>All homepage content is managed through Sanity CMS.</p>
      </div>
    </footer>
  );
}
