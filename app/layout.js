import "./globals.css";

export const metadata = {
  title: "Mega Chat Live – Make friends through your voice",
  description:
    "Mega Chat Live brings real-time voice rooms, playful gifts, and warm communities into one electric social stage.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden bg-white font-sans text-[#181924] antialiased">{children}</body>
    </html>
  );
}
