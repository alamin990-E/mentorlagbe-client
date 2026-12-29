import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import ThemeProvider from "@/component/shared/ThemeProvider";


import { Toaster } from "react-hot-toast";
import Shell from "@/component/shared/Shell";
import { UserProvider } from "@/context/UserContext";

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
          <UserProvider>
            <Shell>{children}</Shell>
            <Toaster position="top-right" />
          </UserProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}