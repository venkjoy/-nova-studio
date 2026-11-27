
import "./globals.css";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmsans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://nova-studio-tawny.vercel.app"),

  title: {
    default: "NOVA® | Creative Digital Studio",
    template: "%s | NOVA®",
  },

  description:
    "NOVA® is a creative digital studio building meaningful digital products, memorable brands and beautiful web experiences.",

  applicationName: "NOVA Creative Studio",

  keywords: [
    "NOVA",
    "Creative Digital Studio",
    "Web Design",
    "Web Development",
    "Brand Identity",
    "UI UX Design",
    "Digital Products",
  ],

  openGraph: {
    title: "NOVA® | Creative Digital Studio",
    description:
      "We design and build digital products people enjoy using.",
    url: "https://nova-studio-tawny.vercel.app",
    siteName: "NOVA",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NOVA Creative Digital Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "NOVA® | Creative Digital Studio",
    description:
      "We design and build digital products people enjoy using.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16123a",
};

const themeScript = `
  try {
    const savedTheme = localStorage.getItem("nova-theme");
    document.documentElement.dataset.theme =
      savedTheme === "light" ? "light" : "dark";
  } catch (error) {
    document.documentElement.dataset.theme = "dark";
  }
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>

      <body className={`${bricolage.variable} ${dmSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
