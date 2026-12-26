import "./globals.css";

export const metadata = {
  title: "Dhobi Express | Laundry pickup and delivery",
  description: "Book a laundry pickup on WhatsApp.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
