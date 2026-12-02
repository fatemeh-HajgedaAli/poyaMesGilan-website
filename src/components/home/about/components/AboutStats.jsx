function toPersianDigits(value) {
  return String(value).replace(/\d/g, (digit) =>
    String.fromCharCode(digit.charCodeAt(0) + 1728),
  );
}

function getLocalizedValue(value, label) {
  const isPersian = /[\u0600-\u06FF]/.test(label);

  return isPersian ? toPersianDigits(value) : value;
}

export default function AboutStats({ stats }) {
  return (
    <div
      className="
        grid w-full flex-1 grid-cols-2 gap-2
        rounded-xl bg-[#4a4d55] p-3
        sm:gap-3 sm:p-4
        lg:min-h-0 lg:gap-2 lg:p-4
      "
    >
      {stats.map((item, index) => (
        <div
          key={`${item.label}-${index}`}
          className="
            about-stat flex h-[150px] flex-col
            items-center justify-center gap-1
            rounded-xl border-2 border-[var(--color-sand)]
            px-2 py-2 text-[var(--color-sand)]
            sm:min-h-[85px]
            lg:min-h-0
          "
        >
          <span className="text-2xl font-medium leading-tight sm:text-3xl lg:text-2xl xl:text-3xl">
            {getLocalizedValue(item.value, item.label)}
          </span>

          <span className="text-center text-xs leading-5 sm:text-sm lg:text-xs xl:text-sm">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
