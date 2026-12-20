import "./globals.css";

export const metadata = {
  title: "Vijayaraj S — Full Stack Developer",
  description:
    "Portfolio of Vijayaraj S, a full stack developer working with React, Next.js and Node.js.",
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
