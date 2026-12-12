import Link from "next/link";
import { SiteArticle } from "@/components/SiteArticle";

export default function NotFound() {
  return (
    <SiteArticle title="Page not found">
      <p>This address is not a MasarCI page. Pick one of the workspaces to continue.</p>
      <ul className="grid list-disc gap-2 pl-6">
        <li><Link href="/workstation/actions" className="underline">Actions</Link></li>
        <li><Link href="/workstation/docker" className="underline">Docker</Link></li>
        <li><Link href="/workstation/kubernetes" className="underline">Kubernetes</Link></li>
        <li><Link href="/workstation/terraform" className="underline">Terraform Review</Link></li>
      </ul>
    </SiteArticle>
  );
}
