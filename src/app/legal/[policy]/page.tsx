"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { getPolicyContent, policyKeys, type PolicyKey } from "@/lib/legal-content";
import { useI18n } from "@/lib/i18n";

export default function LegalPolicyPage() {
  const { language, t } = useI18n();
  const params = useParams<{ policy?: string }>();
  const requestedPolicy = Array.isArray(params.policy) ? params.policy[0] : params.policy;
  const policy = policyKeys.includes(requestedPolicy as PolicyKey) ? requestedPolicy as PolicyKey : "terms";
  const content = getPolicyContent(policy, language);

  return (
    <main className="min-h-screen bg-cyber-bg bg-cyberGlow text-cyber-text">
      <SiteHeader />
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-cyber-muted transition hover:text-cyber-cyan">
          <ArrowLeft size={16} /> {t("backHome")}
        </Link>
        <div className="mt-8">
          <Badge>{t("legal")}</Badge>
          <h1 className="mt-4 font-display text-4xl font-bold">{content.title}</h1>
          <p className="mt-3 text-sm text-cyber-muted">{content.updatedAt}</p>
          <p className="mt-6 text-base leading-8 text-cyber-muted">{content.intro}</p>
        </div>
        <div className="mt-10 space-y-6">
          {content.sections.map((section) => (
            <section key={section.heading} className="border-t border-cyber-border pt-6">
              <h2 className="font-display text-2xl font-semibold">{section.heading}</h2>
              <p className="mt-3 leading-8 text-cyber-muted">{section.body}</p>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
