import { SiteArticle } from "@/components/SiteArticle";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/privacy", "Privacy", "What MasarCI stores on your device and what it sends.");

export default function PrivacyPage() {
  return (
    <SiteArticle title="Privacy">
      <p>MasarCI is a local-first workbench. The app does not require an account and does not upload your edited or imported workbench files to a MasarCI server. Parsing and checks run in your browser.</p>
      <p>Saved authoring artifacts and redacted Terraform review snapshots use browser storage. Clearing site data removes this local workspace. Export items you want to keep before clearing it. The installed app also caches site pages and assets locally.</p>
      <p>The current app does not include its previous visitor counter or analytics script. The hosting provider still receives normal web requests to serve the site. Exported or copied content is shared only when you choose to send it elsewhere.</p>
      <p>Do not paste production secrets into source, even in local mode. Review your files before sharing an export.</p>
    </SiteArticle>
  );
}
