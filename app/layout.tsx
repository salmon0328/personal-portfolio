import "./globals.css";
export const metadata = { title: "Koh Wen Yu" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
