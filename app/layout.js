import "./globals.css";

export const metadata = {
  title: "UTS Design System",
  description: "Project Design System oleh Annisa Maharani",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
