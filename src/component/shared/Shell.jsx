"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";


const Shell = ({ children }) => {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith("/dashboard");

  if (isDashboard) {
    return <div className="flex min-h-screen flex-col">{children}</div>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 px-4">{children}</main>
      <Footer />
    </>
  );
};

export default Shell;