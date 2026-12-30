import { cleanup, renderHook } from "@testing-library/react";
// eslint-disable-next-line no-restricted-imports
import { RecoilRoot, useRecoilValue } from "recoil";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("./schemaSettings.atoms", async () => {
  const { atom } = await import("recoil");
  return {
    taskSchemaStageExclusions: atom<string[] | null>({
      key: "stableDefaultSortTestTask",
      default: null,
    }),
    activeSchemaStageExclusions: atom<string[] | null>({
      key: "stableDefaultSortTestActive",
      default: null,
    }),
  };
});

vi.mock("@fiftyone/state", async () => {
  const { atom } = await import("recoil");
  return {
    fieldVisibilityStage: atom({
      key: "stableDefaultSortTestFieldVisibility",
      default: null,
    }),
    gridSortBy: atom({
      key: "stableDefaultSortTestSort",
      default: null,
    }),
  };
});

import { gridExtendedStages } from "./selectors";

const SORT_BY = "fiftyone.core.stages.SortBy";

afterEach(cleanup);

describe("grid extended stages without an explicit sort", () => {
  it("uses a stable default SortBy on id so pagination does not rely on natural order", () => {
    const { result } = renderHook(() => useRecoilValue(gridExtendedStages), {
      wrapper: RecoilRoot,
    });

    expect(result.current[SORT_BY]).toStrictEqual({
      field_or_expr: "id",
      reverse: false,
      create_index: false,
    });
  });
});
