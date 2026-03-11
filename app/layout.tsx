import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Shared/Navbar";


import { DM_Sans } from "next/font/google";


const dmSans = DM_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Task",
    template: "",
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
    other: [
      { rel: "icon", url: "/favicon.png" },
      { rel: "apple-touch-icon", url: "/favicon.png" },
    ],
  },
  themeColor: "#fe6813",

  


  


};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#fe6813" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="shortcut icon" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
      </head>
      <body
        className={`${dmSans.className} antialiased`}
        suppressHydrationWarning
      >
       

        <Navbar/>

        <main>{children}</main>

        {/* <Footer /> */}
      </body>
    </html>
  );
}
