import "bootstrap/dist/css/bootstrap.min.css"; 
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'animate.css';
// Import Header and Footer components
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientInit from "@/components/ClientInit";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "JayIndia Pest Control",
  description:
    "JayIndia Pest Control is a leading pest management company providing efficient and effective solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {/* Global Header */}
        <Header />

        {/* Main Page Content */}
        <main>{children}</main>
        <ClientInit /> 
        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
