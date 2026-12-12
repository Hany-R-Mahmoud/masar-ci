import type { Metadata } from "next";
import WorkspaceSwitcher from "@/components/workbench/WorkspaceSwitcher";

import { workshopMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = workshopMetadata("actions");

export default function WorkstationLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="workbench-root"><WorkspaceSwitcher /><div className="workbench-route">{children}</div></div>;
}
