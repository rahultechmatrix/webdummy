import "./globals.css";

export const metadata = {
  title: "AquaConstia Water Treatment",
  description: "Constia-style water treatment services website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
