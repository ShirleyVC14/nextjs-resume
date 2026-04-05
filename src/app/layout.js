// src/app/layout.js
import './globals.css'; // Make sure Tailwind is imported

export const metadata = {
  title: 'Shirley Vanoni-Calderon | Resume',
  description: 'Resume of Shirley Vanoni-Calderon, Business Analytics & Information Systems Student',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-zinc-50 dark:bg-black text-gray-800 dark:text-zinc-50 font-sans">
        {children}
      </body>
    </html>
  );
}
