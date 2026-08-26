import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import DailyTasks from "@/components/DailyTasks";
import Chatbot from "@/components/Chatbot";
import FocusTimer from "@/components/FocusTimer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FOCUS",
  description: "Distraction-free learning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-[#0a0a0a] text-white min-h-screen flex flex-col`}>
        {/* Main Content */}
        <div className="flex-1 w-full h-full">
          {children}
        </div>
        
        <FocusTimer />
        <DailyTasks />
        <Chatbot />
      </body>
    </html>
  );
}
