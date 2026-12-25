import type { Metadata } from "next";
import { Do_Hyeon, Gothic_A1 } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const sign = Do_Hyeon({ weight: "400", variable: "--font-sign", subsets: ["latin"] });
const body = Gothic_A1({ weight: ["400", "500", "700"], variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "mymoviereport", template: "%s, mymoviereport" },
  description: "본 영화를 점수와 글로 남기는 감상 기록장",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${sign.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="shell flex-1 py-8">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
