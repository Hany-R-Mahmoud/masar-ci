import Link from "next/link";
import { SiteArticle } from "@/components/SiteArticle";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/rules", "Static check coverage", "What MasarCI's built-in Actions, Docker, Kubernetes and Terraform checks cover.");

export default function RulesPage() {
  return (
    <SiteArticle title="Static check coverage">
      <p>MasarCI checks selected patterns in the artifact open in your browser. Zero findings is not a security approval. It does not run workflows or commands, consult a live cluster, resolve external references, or verify who owns a commit.</p>
      <section>
        <h2 className="mb-2 text-lg font-semibold"><Link href="/workstation/actions" className="underline">GitHub Actions</Link></h2>
        <p>The built-in workflow rules check selected expression (<code>INJECT-001</code>), permission (<code>PERMS-003</code>) and event (<code>PRT-004</code>) patterns. <code>UNPIN-002</code> warns when a modeled external action reference is not a full commit SHA. A full SHA passes a format check only; verify its origin independently. The workbench never substitutes an unverified SHA.</p>
      </section>
      <section>
        <h2 className="mb-2 text-lg font-semibold"><Link href="/workstation/docker" className="underline">Docker and Kubernetes</Link></h2>
        <p>Checks cover selected image, privilege, user, resource and environment patterns. Compose adds informational notices for images without a SHA-256 digest and recognized short-form ports that can bind on all interfaces. Publishing a port may be intentional, and an environment reference cannot tell the app whether a value is present at runtime. The environment panel compares names across saved files; a matching name does not prove that the intended object or value is bound.</p>
      </section>
      <section>
        <h2 className="mb-2 text-lg font-semibold"><Link href="/workstation/terraform" className="underline">Terraform Review</Link></h2>
        <p>The versioned plan checks use the supplied plan only. The example shows a resource relationship inside one plan, not a link to the other workspaces. No execution, state editing, provider refresh, or cost estimates.</p>
      </section>
    </SiteArticle>
  );
}
