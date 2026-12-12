import { describe, expect, it } from "vitest";
import { createWorkflow, addJob, addStep } from "@/lib/model/factory";
import { lint } from "@/lib/lint/lint";

function findingsFor(ref: string, repo = "actions/checkout") {
  const workflow = createWorkflow({ name: "pin-test" });
  addJob(workflow, { id: "build", runsOn: "ubuntu-latest" });
  addStep(workflow, "build", {
    id: "s1",
    name: "Check out",
    kind: "action",
    action: { repo, ref, isSha: false },
  });
  return lint(workflow).filter(({ ruleId }) => ruleId === "UNPIN-002");
}

describe("Linter · immutable action references", () => {
  it.each(["master", "v7", "v7.1.2", "1234abcd"])("warns on %s without offering an unverified fix", (ref) => {
    const findings = findingsFor(ref);
    expect(findings).toHaveLength(1);
    expect(findings[0]).toMatchObject({ severity: "warning", targetStepId: "s1" });
    expect(findings[0].autoFix).toBeUndefined();
  });

  it("accepts the shape of a full SHA without claiming to verify its provenance", () => {
    expect(findingsFor("0123456789abcdef0123456789abcdef01234567")).toHaveLength(0);
  });

  it("does not apply a remote commit rule to local or Docker steps", () => {
    expect(findingsFor("", "./.github/actions/example")).toHaveLength(0);
    expect(findingsFor("", "docker://example/image")).toHaveLength(0);
  });

  it("does not guess a version for an unknown action", () => {
    expect(findingsFor("main", "example-org/example-action")[0]?.autoFix).toBeUndefined();
  });
});
