import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dhanish Marudhu M — Full Stack Developer",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

const ENTRY_GUARD_SCRIPT = `(function(){var d=document.documentElement;
 if(!('animate' in Element.prototype))return;
 try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;}catch(e){}
 d.setAttribute('data-anim','pending');
 window.__entryGuard=setTimeout(function(){d.removeAttribute('data-anim');},4000);
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Questrial&display=block"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;800&family=Pixelify+Sans:wght@400&display=block"
        />
        <script dangerouslySetInnerHTML={{ __html: ENTRY_GUARD_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
