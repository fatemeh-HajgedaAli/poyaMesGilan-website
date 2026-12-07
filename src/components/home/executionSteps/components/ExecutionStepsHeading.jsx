export default function ExecutionStepsHeading({ title, description }) {
  return (
    <div
      className="relative mb-10 mt-4 max-w-2xl
     sm:mb-12 lg:mb-20 "
    >
      {/* Accent */}
      <div className="mb-5 flex items-center gap-3">
        <span className="h-[3px] w-10 rounded-full bg-[#a66a3f]" />
        <span className="h-[3px] w-3 rounded-full bg-[#d9cbb0]" />
      </div>

      {/* Title */}
      <h2
        className="
          text-3xl font-black tracking-tight
          leading-[1.3] text-[#111c20]
          sm:text-4xl
          md:text-6xl md:leading-[1.2]
        "
      >
        {title}
      </h2>

      {/* Description */}
      <p
        className="
          mt-5 max-w-xl justify-content
          text-sm font-normal leading-8
          text-[#111c20]/65
          sm:text-base sm:leading-9
          md:text-lg
          lg:mt-4
        "
      >
        {description}
      </p>
    </div>
  );
}
