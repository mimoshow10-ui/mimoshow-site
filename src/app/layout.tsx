import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MIMO Show | Sua Loja Completa",
  description: "Sua loja completa de produtos Pet, Brinquedos, Decoração e Acessórios com envio rápido em todo o Brasil!",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
};

import { getAnalyticsConfig } from "@/lib/analytics/config";
import AnalyticsScripts from "@/components/analytics/AnalyticsScripts";
import CustomerJourneyTracker from "@/components/analytics/CustomerJourneyTracker";
import CookieConsentBanner from "@/components/analytics/CookieConsentBanner";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const analyticsConfig = await getAnalyticsConfig();

  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${inter.variable} ${poppins.variable} h-full antialiased`}>
      <head>
        <link rel="icon" type="image/png" href="/icon.png?v=3" />
        <link rel="shortcut icon" href="/icon.png?v=3" />
        <link rel="apple-touch-icon" href="/apple-icon.png?v=3" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                if (typeof window === 'undefined' || typeof document === 'undefined') return;
                window.jivo_destroy = function(){};
                window.jivo_init = function(){};
                var isJivo = function(v) {
                  return typeof v === 'string' && /jivosite|jivochat|jivo\\.chat/i.test(v);
                };
                var origSetAttr = Element.prototype.setAttribute;
                Element.prototype.setAttribute = function(k, v) {
                  if ((k === 'src' || k === 'href') && isJivo(v)) return;
                  return origSetAttr.apply(this, arguments);
                };
                try {
                  var desc = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'src');
                  if (desc && desc.set && desc.configurable) {
                    Object.defineProperty(HTMLScriptElement.prototype, 'src', {
                      set: function(v) {
                        if (isJivo(v)) return;
                        return desc.set.call(this, v);
                      },
                      get: desc.get,
                      configurable: true
                    });
                  }
                } catch(e) {}
                var isJivoNode = function(n) {
                  if (!n || n.nodeType !== 1) return false;
                  var tag = (n.tagName || '').toUpperCase();
                  var id = String(n.id || '');
                  var cls = String(n.className || '');
                  var src = String(n.getAttribute && n.getAttribute('src') || '');
                  return tag === 'JDIV' || /jivo/i.test(id) || /jivo/i.test(cls) || isJivo(src);
                };
                var origAppend = Node.prototype.appendChild;
                Node.prototype.appendChild = function(n) {
                  if (isJivoNode(n)) return n;
                  return origAppend.apply(this, arguments);
                };
                var origInsert = Node.prototype.insertBefore;
                Node.prototype.insertBefore = function(n, ref) {
                  if (isJivoNode(n)) return n;
                  return origInsert.apply(this, arguments);
                };
                if (typeof MutationObserver !== 'undefined') {
                  new MutationObserver(function() {
                    document.querySelectorAll('jdiv, [id*="jivo"], [class*="jivo"], iframe[src*="jivosite"], script[src*="jivosite"]').forEach(function(el){ el.remove(); });
                  }).observe(document.documentElement, { childList: true, subtree: true });
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background text-text overflow-x-hidden w-full max-w-[100vw]">
        <AnalyticsScripts config={analyticsConfig} />
        <CustomerJourneyTracker />
        {children}
        <CookieConsentBanner />
      </body>
    </html>
  );
}
