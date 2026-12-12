import type { LintFinding, Rule } from "../types";
import type { Workflow } from "@/lib/model/types";

const FULL_COMMIT_SHA = /^[0-9a-f]{40}$/i;

export const unpinnedAction: Rule = {
  id: "UNPIN-002",
  run: (workflow: Workflow): LintFinding[] =>
    workflow.jobs.flatMap((job) => job.steps.flatMap((step): LintFinding[] => {
      if (step.kind !== "action" || !step.action) return [];
      const { repo, ref } = step.action;
      if (repo.startsWith("./") || repo.startsWith("docker://") || FULL_COMMIT_SHA.test(ref)) return [];
      return [{
        ruleId: "UNPIN-002",
        severity: "warning",
        title: "Action reference is not pinned to a full commit SHA",
        message: "This tag, branch, or short ref is not a full SHA pin. Use a verified full commit SHA from the action's own repository; the local analyzer does not resolve refs, verify immutable releases, or fetch code.",
        targetJobId: job.id,
        targetStepId: step.id,
      }];
    })),
};
