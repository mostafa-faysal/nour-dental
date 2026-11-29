import "./globals.css";
import QueryProvider from "@/components/providers/QueryProvider";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Nour Dental Clinic | Concept demo by Devix",
  description: "Fictional dental clinic. A Next.js concept demo with a working booking API.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="nour">
      <body className="bg-base-100 text-base-content">
        <QueryProvider><TopBar /><Header /><main>{children}</main><Footer /></QueryProvider>
      </body>
    </html>
  );
}
