"use client";

import { useEffect } from "react";

const HOME_URL = "/poyaMesGilan-website/fa/";

export default function RootPage() {
  useEffect(() => {
    window.location.replace(HOME_URL);
  }, []);

  return (
    <main>
      <a href={HOME_URL}>
        ورود به وب‌سایت پویا مس گیلان
      </a>
    </main>
  );
}