import "./globals.css";
import { Barlow, Lora } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Providers from "@/components/Providers";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import { company } from "@/lib/company";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-barlow",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-lora",
});

export const metadata = {
  metadataBase: new URL(company.website),
  title: {
    default: "Vaibhav International | Titanium Dioxide, Resins, Stearates & Road Marking Materials",
    template: "%s | Vaibhav International",
  },
  description:
    "Vaibhav International – ISO-certified supplier since 2004 of rutile titanium dioxide, hydrocarbon resins, stearates, glass beads, thermoplastic road marking paint, road marking machines and 280+ industrial raw materials. New Delhi, India.",
  openGraph: {
    siteName: "Vaibhav International",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e3a5d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${barlow.variable} ${lora.variable}`}>
      <body>
        <Providers>
          <SmoothScroll>
            <TopBar />
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
          </SmoothScroll>
          <FloatingContact />
        </Providers>
      </body>
    </html>
  );
}