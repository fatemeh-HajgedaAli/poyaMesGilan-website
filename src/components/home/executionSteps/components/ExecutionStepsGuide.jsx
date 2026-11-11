export default function ExecutionStepsGuide({ isRTL }) {
  return (
    <p
      className="
        mx-auto mb-10 w-fit
        rounded-full
        border border-[#c49a6c]/30
        bg-[#d9cbb0]/30
        px-3 py-1.5
        text-center
        text-xs font-medium
        text-[#111c20]/75
        shadow-sm
        md:text-sm
        lg:hidden
      "
    >
      {isRTL
        ? "برای مشاهده اطلاعات، روی کارت‌ها کلیک کنید"
        : "Click on the cards to view their information"}
    </p>
  );
}
