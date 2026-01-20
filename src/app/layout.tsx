import "./globals.css";

import { IntlProvider } from "smarthr-ui";

import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Next.js App",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <IntlProvider locale="ja">
        <body className="shr-bg-background">{children}</body>
      </IntlProvider>
    </html>
  );
}
