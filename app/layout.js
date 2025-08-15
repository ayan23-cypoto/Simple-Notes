
import { Fugaz_One, Geist, Geist_Mono, Share_Tech } from "next/font/google"; 
import "./globals.css";
import Link from "next/link";
import Header from "./head";
import { AuthProvider } from "./context/AuthContext";

const shareTech = Share_Tech({
  weight: "400",
  variable: "--font-share-tech",
  subsets: ["latin"],
})

const fugazOne = Fugaz_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-fugaz-one", 
});

export const metadata = {
  title: "Simple Notes",
  description: "Next.JS Notepad App",
};

export default function RootLayout({ children }) {
  // This section ensures consistent rendering
  const header = (
    <header className="p-4 sm:p-8 flex items-center justify-between gap-4">
      <Link href={'/'}>
        <h1 className={`${fugazOne.className}`}>📜 <span className="text-base sm:text-lg textGradient">Simple Notes</span></h1>
      </Link>
    </header>
  );

  const footer = (
    <footer className="p-4 sm:p-8 grid place-items-center">
      <p className={`text-center text-indigo-500 ${fugazOne.className}`}>Forged with Love 💙 by <span className="text-amber-300">baarbi3</span> on Discord</p>
    </footer>
  );

  return (
    <html lang="en">
      <AuthProvider>
      <Header></Header>
        <body
          className={`w-full max-w-[1000px] mx-auto text-sm sm:text-base min-h-screen flex flex-col 
            ${shareTech.variable} ${fugazOne.variable} antialiased text-slate-800`}
        >
          {header}
          {children}
          {footer}
        </body>
      </AuthProvider>
    </html>
  );
}
