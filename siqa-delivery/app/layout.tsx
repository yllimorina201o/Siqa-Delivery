import "./globals.css";
import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

export const metadata = {
  title: "Siqa Delivery",
  description: "Delivery from Germany to Kosovo, Albania & North Macedonia",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <nav className="bg-primary text-white px-6 py-4 flex justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/siqadelivery.png" // <-- public folder path, no "public/" prefix
              alt="Siqa Delivery"
              width={40}
              height={40}
            />
            <span className="font-bold">Siqa Delivery</span>
          </div>

          <div className="flex gap-6">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/order/submit">Submit Order</Link>
            <Link href="/auth/login">Login</Link>
          </div>
        </nav>

        <main className="min-h-screen bg-gray-50">{children}</main>

        <footer className="bg-primary text-white text-center py-4">
          © {new Date().getFullYear()} Siqa Delivery
        </footer>

      </body>
    </html>
  );
}
