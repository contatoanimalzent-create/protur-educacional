import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { SiteFooter } from "@/components/site-footer";

export function LegalPage({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-protur-cream text-protur-green">
      <header className="mx-auto w-full max-w-3xl px-6 pt-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-protur-green/70 transition-colors hover:text-protur-green">
          <ArrowLeft size={16} weight="bold" />
          Voltar ao site
        </Link>
        <h1 className="mt-8 text-4xl font-bold leading-[1.14] tracking-tight md:text-5xl">{titulo}</h1>
      </header>
      <article className="mx-auto w-full max-w-3xl flex-1 px-6 pb-24 pt-6 text-[15px] leading-relaxed text-protur-green/80 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-protur-green [&_li]:my-1.5 [&_p]:my-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </article>
      <SiteFooter />
    </div>
  );
}
