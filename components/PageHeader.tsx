export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-pad pt-52 pb-24 md:pt-64 md:pb-36 bg-bg">
      <div className="mx-auto max-w-content">
        <p className="eyebrow mb-8">{eyebrow}</p>
        <h1 className="font-display font-medium text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.05] text-warm-white max-w-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-8 text-text-gray max-w-xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
