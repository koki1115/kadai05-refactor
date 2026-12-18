import "./globals.css";

export const metadata = { title: "お天気アプリ（Next.js版）" };

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
