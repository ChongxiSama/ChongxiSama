import { notFound } from "next/navigation";
import ConnectSection from "@/components/ConnectSection";
import GridGuides from "@/components/GridGuides";
import Masthead from "@/components/Masthead";
import PosterHero from "@/components/PosterHero";
import PracticeSection from "@/components/PracticeSection";
import TimetableSection from "@/components/TimetableSection";
import { getDictionary, isValidLocale } from "@/lib/i18n";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);

  return (
    <div id="top" className="min-h-dvh bg-paper text-carbon">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Masthead dict={dict} />
        </div>

        <main className="lg:col-span-8">
          <PosterHero dict={dict} />
          <PracticeSection dict={dict} />
          <TimetableSection dict={dict} />
          <ConnectSection dict={dict} />
        </main>
      </div>

      <GridGuides />
    </div>
  );
}
