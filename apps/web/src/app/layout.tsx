import "./globals.css";
import Link from "next/link";
import { env } from "@aircraft-mx/env";

export const metadata = {
  title: env.NEXT_PUBLIC_APP_NAME,
  description: "Aircraft maintenance tracking MVP"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid #ddd",
            display: "flex",
            gap: "16px"
          }}
        >
          <Link href="/">Dashboard</Link>
          <Link href="/aircraft">Aircraft</Link>
          <Link href="/documents">Documents</Link>
          <Link href="/due-items">Due Items</Link>
        </header>

        <main style={{ padding: "24px" }}>{children}</main>
      </body>
    </html>
  );
}