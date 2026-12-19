import { workshopMetadata } from "@/lib/page-metadata";
import DomainWorkspace from "@/components/workbench/DomainWorkspace";

export const metadata = workshopMetadata("kubernetes");

export default function KubernetesWorkspacePage() {
  return <DomainWorkspace domain="kubernetes" title="Kubernetes workbench" description="Map workloads, services, selectors, requests, and security context without kubeconfig or cluster access." artifactName="manifests.yaml" />;
}
