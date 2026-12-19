import { expect, it } from "vitest";
import { workspacePreset } from "@/lib/domains/workspace-presets";
import { parseTerraformPlan } from "../terraform";

it("shows a real resource reference in the built-in plan's topology", () => {
  const plan = parseTerraformPlan(workspacePreset("terraform"));
  expect(plan.ok).toBe(true);
  if (!plan.ok) return;
  expect(plan.value.graph.edges).toEqual([{
    from: "aws_s3_bucket_versioning.assets",
    to: "aws_s3_bucket.assets",
    label: "references",
  }]);
});
