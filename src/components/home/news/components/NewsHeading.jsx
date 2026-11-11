export default function NewsHeading({ title }) {
  return (
    <div className="mb-7 text-center sm:mb-9 lg:mb-8">
      <h2 className="inline-block text-2xl font-bold text-[#111c20] sm:text-3xl md:text-4xl">
        {title}
      </h2>

      <span className="mx-auto mt-3 block h-[3px] w-20 rounded-full bg-[#a66a3f] sm:w-24 md:w-32" />
    </div>
  );
}
