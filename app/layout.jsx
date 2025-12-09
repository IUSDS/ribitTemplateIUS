import Header from "@/components/header/Header";
import "./globals.css";
import { headerData } from "@/utils/data/headerData/data";
import { footerData } from "@/utils/data/footerData/data";
import { Kanit } from "next/font/google";
import Footer2 from "@/components/footer/Footer2";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

/**
 * RootLayout component.
 * The top-level layout for the application.
 * Includes global styles, font configuration, Google Analytics, Header, and Footer.
 *
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - The content to render within the layout.
 */
export default function RootLayout({ children }) {
  return (
    <html className="" lang="en">
      <head>
        <link
          rel="icon"
          type="image/png"
          href="/favicon-32x32.png"
          sizes="32x32"
        />
        <link
          rel="icon"
          type="image/png"
          href="/favicon-16x16.png"
          sizes="16x16"
        />
        {/* ✅ Google Analytics Script */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-FV4457XV04"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-FV4457XV04', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body
        className={`overflow-x-hidden  dark:bg-secondary`}
      >
        <Header headerData={headerData} />
        {children}
        <Footer2 footerData={footerData} />
      </body>
    </html>
  );
}
