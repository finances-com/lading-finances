import type { Metadata } from "next";
import { site } from "@/config/site";
import { messages } from "@/lib/messages";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  ...(site.url ? { metadataBase: site.url } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-GT">
      <body>
        <a href="#main">{messages.common.skipToContent}</a>
        {children}
      </body>
    </html>
  );
}
