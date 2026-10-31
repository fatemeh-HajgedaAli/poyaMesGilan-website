import "./globals.css";

export const metadata = {
  title: {
    default: "پویا مس گیلان",
    template: "%s | پویا مس گیلان",
  },
  description: "وب‌سایت رسمی شرکت پویا مس گیلان",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
