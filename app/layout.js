import "./globals.css";

export const metadata = {
  icons: { icon: "/favicon.svg" },
  title: "Vijayaraj S — Full Stack Developer (React, Next.js, Node.js)",
  description:
    "Full Stack Developer with 5+ years of experience in React.js, Next.js and Node.js across e-commerce, banking and marketplace products.",
  openGraph: {
    title: "Vijayaraj S — Full Stack Developer",
    description: "React, Next.js and Node.js projects and experience.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
