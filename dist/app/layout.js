import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppHeader from "./components/AppHeader";
import Toolbar from "./components/Toolbar";
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});
const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});
export const metadata = {
    title: "Our Spots",
    description: "A Guide for Eating Out",
};
export default function RootLayout({ children, }) {
    return (_jsx("html", { lang: "en", children: _jsxs("body", { className: `${geistSans.variable} ${geistMono.variable} antialiased`, children: [_jsx(AppHeader, {}), _jsx(Toolbar, {}), children] }) }));
}
