export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10"
      style={{
        background:
          "linear-gradient(180deg, #0a0a0a 0%, #16181a 25%, #3b3f43 55%, #8f8a7c 78%, #d9c9a8 100%)",
      }}
    />
  );
}
