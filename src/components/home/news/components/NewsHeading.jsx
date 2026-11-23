export default function NewsHeading({ title }) {
  return (
    <div className="mb-10 lg:mb-12">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px w-10 bg-[#c49a6c]" />

        <span className="text-xs font-semibold tracking-[0.2em] text-[#a88a5e]">
          NEWS & INSIGHTS
        </span>
      </div>

      <h2 className="text-2xl font-bold leading-relaxed text-[#17221f] sm:text-3xl lg:text-4xl">
        {title}
      </h2>
    </div>
  );
}
