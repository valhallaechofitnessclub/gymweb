import { getDictionary } from "@/dictionary";
import { DictionaryProvider } from "@/app/context/DictionaryContext";
import Header from "./sections/Header";
import Background from "@/components/Background";
import Footer from "./sections/Footer";

import type { Metadata } from "next";

const SEO = {
  ge: {
    title: "Valhalla Echo Fitness Club — ფიტნეს კლუბი თბილისში",
    description:
      "ფიტნეს კლუბი საბურთალოზე (ჭაბუკიანის 2) და გლდანში (მარკ ბრონშტეინის I ჩიხი 2). ღიაა ყოველდღე 08:00–23:15. ტელ: 032 256 01 09.",
    locale: "ka_GE",
  },
  en: {
    title: "Valhalla Echo Fitness Club — Gym in Tbilisi",
    description:
      "Gym in Tbilisi with two branches: Saburtalo (2 Chabukiani St) and Gldani (2 Mark Bronshtein I Dead End). Open daily 08:00–23:15. Tel: +995 32 256 01 09.",
    locale: "en_US",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const seo = lang === "ge" ? SEO.ge : SEO.en;
  return {
    metadataBase: new URL("https://valhalla-echo-fitness.com"),
    title: seo.title,
    description: seo.description,
    icons: {
      icon: "/favicon.ico",
    },
    alternates: {
      canonical: `/${lang === "ge" ? "ge" : "en"}`,
      languages: { ka: "/ge", en: "/en" },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `https://valhalla-echo-fitness.com/${lang === "ge" ? "ge" : "en"}`,
      siteName: "Valhalla Echo Fitness Club",
      locale: seo.locale,
      type: "website",
      images: [
        {
          url: "https://valhalla-echo-fitness.com/og-image.jpg",
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = getDictionary(lang); // Load once here

  return (
    <>
      <Background />
      <Header dict={dict.header} />
      <DictionaryProvider dict={dict} lang={lang}>
        {children}
        <Footer />
      </DictionaryProvider>
    </>
  );
}
