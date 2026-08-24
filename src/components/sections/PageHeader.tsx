type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageHeader({
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-20">
      <p className="mb-5 text-sm uppercase tracking-[0.35em] text-[#8a643f]">
        {eyebrow}
      </p>

      <h1 className="max-w-6xl text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
        {title}
      </h1>

      <p className="mt-8 max-w-3xl text-lg leading-8 text-[#4f463b] md:text-xl">
        {description}
      </p>
    </section>
  );
}