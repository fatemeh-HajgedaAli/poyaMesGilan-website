const BASE_PATH = "/poyaMesGilan-website";

function getDemoHref(href) {
  if (typeof href !== "string") {
    return href;
  }

  // External links and same-page anchors
  if (!href.startsWith("/") || href.startsWith("//")) {
    return href;
  }

  const match = href.match(/^([^?#]*)(.*)$/);
  let pathname = match[1];
  const suffix = match[2];

  if (
    pathname !== BASE_PATH &&
    !pathname.startsWith(`${BASE_PATH}/`)
  ) {
    pathname = `${BASE_PATH}${pathname}`;
  }

  if (
    !pathname.endsWith("/") &&
    !/\.[^/]+$/.test(pathname)
  ) {
    pathname += "/";
  }

  return pathname + suffix;
}

export default function DemoLink({
  href,
  children,
  prefetch,
  scroll,
  replace,
  shallow,
  locale,
  onNavigate,
  passHref,
  legacyBehavior,
  ...props
}) {
  return (
    <a href={getDemoHref(href)} {...props}>
      {children}
    </a>
  );
}