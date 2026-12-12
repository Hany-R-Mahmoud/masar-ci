import Link from "next/link";
import type { ReactNode } from "react";

export function SiteArticle({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 leading-relaxed">
      <nav aria-label="MasarCI pages" className="mb-8 flex flex-wrap gap-x-5 gap-y-2">
        <Link href="/" className="underline">MasarCI home</Link>
        <Link href="/workstation/actions" className="underline">Open workbench</Link>
        <Link href="/rules" className="underline">Rule coverage</Link>
        <Link href="/privacy" className="underline">Privacy</Link>
      </nav>
      <h1 className="mb-5 text-3xl font-bold">{title}</h1>
      <div className="space-y-5">{children}</div>
    </main>
  );
}
