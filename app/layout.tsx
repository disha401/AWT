import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Link from "next/link";
import BootstrapClient from "@/components/BootstrapClient";
import Navbar from "@/components/Navbar";


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
      </head>
      <body>
        <Navbar />
        <main className="main-content">
          <div className="container mt-3">

            {children}
          </div>
        </main>
        <BootstrapClient />
      </body>
    </html>
  );
}
