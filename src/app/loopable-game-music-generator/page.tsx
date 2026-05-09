import { KeywordLandingPage } from "@/components/seo/keyword-landing-page";
import { buildSeoKeywordJsonLd, buildSeoKeywordMetadata } from "@/lib/seo-page-metadata";
import { seoKeywordPageBySlug } from "@/lib/seo-keyword-pages";

const page = seoKeywordPageBySlug["loopable-game-music-generator"];

export const metadata = buildSeoKeywordMetadata(page);

export default function LoopableGameMusicGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSeoKeywordJsonLd(page)) }} />
      <KeywordLandingPage page={page} />
    </>
  );
}
