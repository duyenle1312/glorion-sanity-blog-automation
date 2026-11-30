import { describe, expect, it } from "vitest";
import { filterRunsWithKnownProjects, parseReceivedDetail } from "@/lib/run-summary";

describe("filterRunsWithKnownProjects", () => {
  it("omits complete history entries with missing or unknown projects", () => {
    const runs = [
      { runId: "known", project: "Glorion Media" },
      { runId: "legacy", project: "Tsvetta Website" },
      { runId: "missing", project: null },
      { runId: "unknown", project: "Unknown project" },
    ];

    expect(filterRunsWithKnownProjects(runs).map((run) => run.runId)).toEqual(["known", "legacy"]);
  });
});

describe("parseReceivedDetail", () => {
  it("splits file name and project", () => {
    expect(parseReceivedDetail("NFL draft.docx → Tsvetta Website")).toEqual({
      filename: "NFL draft.docx",
      project: "Tsvetta Website",
    });
  });

  it("treats older runs without a project as Glorion Media", () => {
    expect(parseReceivedDetail("old.docx")).toEqual({ filename: "old.docx", project: "Glorion Media" });
  });
});
