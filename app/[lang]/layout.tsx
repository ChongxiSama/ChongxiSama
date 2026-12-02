import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, getHtmlLang, isValidLocale, LOCALES } from "@/lib/i18n";
import "../globals.css";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const dict = getDictionary(lang);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    authors: [{ name: "Chongxi" }],
    alternates: {
      canonical: `https://chongxi.us/${lang}`,
      languages: {
        "en-US": "https://chongxi.us/en",
        "zh-CN": "https://chongxi.us/zh-cn",
        "x-default": "https://chongxi.us/en",
      },
    },
    icons: {
      icon: "https://github.com/ChongxiSama.png",
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      url: `https://chongxi.us/${lang}`,
      siteName: "Chongxi's Digital Hub",
      images: [
        {
          url: "https://github.com/ChongxiSama.png",
          width: 800,
          height: 800,
        },
      ],
      locale: dict.meta.ogLocale,
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const htmlLang = getHtmlLang(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://chongxi.us/#person",
        name: "Chongxi",
        alternateName: ["xi", "重熙", "Chongxi3555"],
        url: "https://chongxi.us/",
        image: "https://github.com/ChongxiSama.png",
        identifier: "0009-0007-9348-1534",
        description: dict.meta.description,
        sameAs: [
          "https://xice.cx/",
          "https://github.com/ChongxiSama",
          "https://t.me/CEPATECH",
          "https://orcid.org/0009-0007-9348-1534",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://chongxi.us/#website",
        url: "https://chongxi.us/",
        name: "Chongxi's Digital Hub",
        inLanguage: htmlLang,
        publisher: { "@id": "https://chongxi.us/#person" },
      },
    ],
  };

  return (
    <html
      lang={htmlLang}
      className="scroll-smooth overflow-x-clip bg-paper text-carbon"
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d)}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen overflow-x-clip bg-paper text-carbon">{children}</body>
    </html>
  );
}
