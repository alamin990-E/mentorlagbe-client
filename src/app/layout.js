import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/component/shared/Navbar";
import ThemeProvider from "@/component/shared/ThemeProvider";
import Footer from "@/component/shared/Footer";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata = {
  title: "MentorLagbe | Home",
  description:
    "Smart tuition and mentorship finder and booking platform for students, tutors, and admins.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
     <body className="min-h-full flex flex-col bg-[#ECFDF5] dark:bg-[#0F1016]">
  <ThemeProvider>
    <Navbar />
    <main className="px-4 flex-1">{children}</main>
    <Footer />
    <Toaster position="top-right" />
  </ThemeProvider>
</body>
    </html>
  );
}
