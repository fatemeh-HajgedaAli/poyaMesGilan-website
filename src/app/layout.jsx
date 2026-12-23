import "./globals.css";

export const metadata = {
  metadataBase: new URL(
    "https://fatemeh-hajgedaali.github.io"
  ),
  title: {
    default: "پویا مس گیلان | Poya Mes Gilan",
    template: "%s | پویا مس گیلان",
  },
  description: "وب‌سایت رسمی شرکت پویا مس گیلان؛ معرفی شرکت، خدمات و پروژه‌ها.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
