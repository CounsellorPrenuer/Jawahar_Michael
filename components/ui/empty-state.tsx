type EmptyStateProps = {
  title: string;
  message: string;
};

export function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <div className="panel p-8 text-center">
      <p className="text-lg font-semibold text-midnight">{title}</p>
      <p className="mt-3 text-sm leading-7 text-slate-500">{message}</p>
    </div>
  );
}
