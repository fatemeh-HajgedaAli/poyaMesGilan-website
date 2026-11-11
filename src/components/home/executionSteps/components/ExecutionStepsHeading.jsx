export default function ExecutionStepsHeading({ title, description }) {
  return (
    <div className="mb-8 mt-32 max-w-2xl sm:mb-10 lg:mb-8">
      <h2 className="text-3xl font-extrabold text-[#111c20] sm:text-4xl md:text-6xl">
        {title}
      </h2>

      <p className="mt-4 max-w-xl text-sm leading-7 text-[#111c20]/70 sm:text-base sm:leading-8 md:text-xl lg:mt-3">
        {description}
      </p>
    </div>
  );
}
