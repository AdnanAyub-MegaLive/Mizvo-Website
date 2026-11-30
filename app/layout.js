import "./globals.css";

export const metadata = {
  title: "Mizvo Live – Make friends through your voice",
  description:
    "Mizvo Live brings real-time voice rooms, playful gifts, and warm communities into one electric social stage.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden bg-white font-sans text-[#070826] antialiased">{children}</body>
    </html>
  );
}
