import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const halant = Halant({
  variable: "--font-halant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sekar Fitness Equipments - Premium Gym Equipment",
  description: "Premium quality gym equipment including dumbbells, weight plates, barbells, kettlebells, and home gym setups. Trusted by 1000+ customers. Fast delivery across India.",
  keywords: "gym equipment, dumbbells, weight plates, barbells, kettlebells, home gym, fitness equipment, premium quality",
  metadataBase: new URL("https://sekarfitness.com"),
  alternates: {
    canonical: "https://sekarfitness.com",
  },
  openGraph: {
    title: "Sekar Fitness Equipments - Premium Gym Equipment",
    description: "Premium quality gym equipment for home and commercial use. Shop dumbbells, plates, barbells, kettlebells, and complete gym setups.",
    url: "https://sekarfitness.com",
    siteName: "Sekar Fitness Equipments",
    type: "website",
    images: [
      {
        url: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-gym-equipment-display-featu-1773990081224-2d54c960.png",
        alt: "Sekar Fitness Premium Gym Equipment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sekar Fitness Equipments - Premium Gym Equipment",
    description: "Premium quality gym equipment trusted by 1000+ customers across India",
    images: [
      "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BCPHBidiTnQGaPoA4iSaoFMwUh/professional-gym-equipment-display-featu-1773990081224-2d54c960.png",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${halant.variable} ${inter.variable} ${dmSans.variable} antialiased`}
        >
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
          }}
        />
        </body>
      </ServiceWrapper>
    </html>
  );
}