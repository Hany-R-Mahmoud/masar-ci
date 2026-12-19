import type { Metadata } from "next";

export const landingDescription = "Author and review Actions, Docker, Kubernetes, and Terraform artifacts locally with deterministic static evidence.";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const brandedTitle = `${title} · MasarCI`;
  const image = { url: "/social-card-v2.png", width: 1200, height: 630, alt: "MasarCI visual DevOps workbench" };
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: "MasarCI", title: brandedTitle, description, images: [image] },
    twitter: { card: "summary_large_image", title: brandedTitle, description, images: [image] },
  };
}

const workshops = {
  actions: ["Actions Workbench", "Author, inspect, and export GitHub Actions workflows locally."],
  docker: ["Docker Workbench", "Author and review Dockerfiles and Compose services locally."],
  kubernetes: ["Kubernetes Workbench", "Author manifests and inspect Kubernetes relationships locally."],
  terraform: ["Terraform Review", "Review relationships and changes in redacted Terraform plan JSON locally."],
} as const;

export function workshopMetadata(workshop: keyof typeof workshops): Metadata {
  const [title, description] = workshops[workshop];
  return { ...pageMetadata(`/workstation/${workshop}`, title, description), robots: { index: false, follow: false } };
}
