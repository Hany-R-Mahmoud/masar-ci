import { workshopMetadata } from "@/lib/page-metadata";
import DockerWorkspace from "@/components/workbench/DockerWorkspace";

export const metadata = workshopMetadata("docker");

export default function DockerWorkspacePage() {
  return <DockerWorkspace />;
}
