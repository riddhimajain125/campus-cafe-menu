// TODO Task 3: import localFont from "next/font/local", create the Inter font from
// ./fonts/Inter-Regular.woff2 (display: "swap"), and add its className to <html>.
import "./globals.css";
import LocalFont from "next/font/local"

const inter = LocalFont({ src: "./fonts/Inter-Regular.woff2" , display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
