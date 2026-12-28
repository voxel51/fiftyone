import { PillButton } from "@fiftyone/components";
import * as fos from "@fiftyone/state";
import { ChecklistIcon } from "@voxel51/voodo";
import type { KeyboardEvent } from "react";
import { useCallback, useMemo, useRef } from "react";
import { useRecoilValue, useRecoilValueLoadable } from "recoil";
import Loading from "../../../Actions/Loading";
import { useSelectAllSamples } from "../../../Actions/Selected/hooks";
import type { ActionProps } from "../../../Actions/types";
import { ActionDiv, getStringAndNumberProps } from "../../../Actions/utils";

export default ({ adaptiveMenuItemProps }: ActionProps) => {
  const { selectAll, loading } = useSelectAllSamples();
  const setSelected = fos.useSetSelected();
  const selected = useRecoilValue(fos.selectedSamples);
  const elementNames = useRecoilValue(fos.elementNames);
  const dataset = useRecoilValue(fos.datasetName);
  const view = useRecoilValue(fos.view);
  const filters = useRecoilValue(fos.filters);
  const extended = useRecoilValue(fos.extendedStages);
  const isGroup = useRecoilValue(fos.isGroup);
  const groupSlice = useRecoilValue(fos.groupSlice);
  const boundary = useRecoilValue(fos.selectionScopeBoundary);

  const scopeKey = useMemo(
    () =>
      JSON.stringify({
        dataset,
        view,
        filters,
        extended,
        slice: isGroup ? groupSlice : undefined,
        boundary,
      }),
    [boundary, dataset, extended, filters, groupSlice, isGroup, view],
  );
  const selectedViewIdsRef = useRef<{
    scopeKey: string;
    ids: string[];
  } | null>(null);

  const countLoadable = useRecoilValueLoadable(
    fos.count({ path: "_", extended: true, modal: false }),
  );
  const totalCount =
    countLoadable.state === "hasValue" &&
    typeof countLoadable.contents === "number"
      ? countLoadable.contents
      : null;

  const trackedForScope =
    selectedViewIdsRef.current?.scopeKey === scopeKey
      ? selectedViewIdsRef.current.ids
      : null;
  const allSelected =
    totalCount !== null &&
    totalCount > 0 &&
    selected.size >= totalCount &&
    trackedForScope !== null &&
    trackedForScope.length > 0 &&
    trackedForScope.every((id) => selected.has(id));
  const empty = totalCount === 0;

  const onClick = useCallback(() => {
    if (loading || empty) {
      return;
    }

    if (allSelected) {
      selectedViewIdsRef.current = null;
      setSelected(new Map());
      return;
    }

    void selectAll().then((ids) => {
      if (ids && ids.length > 0) {
        selectedViewIdsRef.current = { scopeKey, ids };
      }
    });
  }, [allSelected, empty, loading, scopeKey, selectAll, setSelected]);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onClick();
      }
    },
    [onClick],
  );

  const title = empty
    ? `No ${elementNames.plural} in view`
    : allSelected
      ? `Deselect all ${elementNames.plural}`
      : `Select all ${elementNames.plural} in view`;

  return (
    <ActionDiv {...(getStringAndNumberProps(adaptiveMenuItemProps) || {})}>
      <PillButton
        icon={
          loading ? (
            <Loading />
          ) : (
            <ChecklistIcon style={{ width: "1.5rem", height: "1.5rem" }} />
          )
        }
        open={false}
        highlight={allSelected}
        onClick={onClick}
        onKeyDown={onKeyDown}
        role="button"
        tabIndex={empty ? -1 : 0}
        aria-disabled={empty || loading}
        title={title}
        aria-label={title}
        tooltipPlacement="top"
        style={{
          cursor: empty ? "not-allowed" : loading ? "default" : "pointer",
        }}
        data-cy="action-select-all"
      />
    </ActionDiv>
  );
};
