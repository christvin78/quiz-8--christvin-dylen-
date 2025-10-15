import "./globals.css";

export const metadata = {
  title: "Quiz 8 - Context API + useContext",
  description: "Interactive Next.js Context API Demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
