import "./globals.css";

export const metadata = {
  title: "Teleperform Pricing Matrix",
  description: "Animated software product pricing matrix and feature showcase screen",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
