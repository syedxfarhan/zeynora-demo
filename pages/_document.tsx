import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="theme-color" content="#fffaf0" />
        <meta name="description" content="ZEYNORA — Luxury women's fashion. Emotional, elegant, cinematic." />
      </Head>
      <body className="antialiased bg-ivory text-vine">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
