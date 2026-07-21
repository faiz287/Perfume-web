import "./globals.css";

export const metadata = {
  title: "ESSENCE NOIR | Haute Parfumerie & Private Reserve Fragrances",
  description: "Discover Essence Noir, an artisanal luxury perfume house. Handcrafted in Grasse with rare Cambodian Oud, Rose de Mai, and Italian Bergamot. Unrivaled sillage and timeless sophistication.",
  keywords: ["luxury perfume", "haute parfumerie", "niche fragrance", "Essence Noir", "Grasse perfume", "Cambodian Oud", "Rose de Mai"],
  openGraph: {
    title: "ESSENCE NOIR | Haute Parfumerie",
    description: "An Olfactory Masterpiece Crafted for the Extraordinary.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-[#070709] text-[#F4EFE6] antialiased selection:bg-[#D4AF37] selection:text-[#070709]">
        {children}
      </body>
    </html>
  );
}
