import './globals.css';

export const metadata = {
  title: 'Smart TV App',
  description: 'High-End Smart TV Web Application',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-dark-bg text-white">{children}</body>
    </html>
  );
}