import "@/app/globals.css";
import { dmSans } from "@/app/ui/fonts";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Expenses Chart Component",
	description:
		"A simple expenses chart component built with Next.js and TypeScript.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${dmSans.className}`}>
			<body>{children}</body>
		</html>
	);
}
