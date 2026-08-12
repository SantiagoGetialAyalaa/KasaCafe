import "./globals.css";

export const metadata = {
  title: "KASA Tradición | Un café, nuestra historia",
  description:
    "Café 100% colombiano de Los Andes, Nariño. KASA Tradición — Familia Díaz.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
