import { isRgbMaskTargets } from "@fiftyone/looker/src/overlays/util";
import { KeypointSkeleton } from "@fiftyone/looker/src/state";
import {
  datasetAppConfigFragment,
  datasetAppConfigFragment$data,
  datasetAppConfigFragment$key,
  datasetFragment,
  datasetFragment$key,
  graphQLSyncFragmentAtom,
} from "@fiftyone/relay";
import { fieldVisibilityStage, gridSortBy } from "@fiftyone/state";
import { is3d } from "@fiftyone/utilities";
import { atomFamily, DefaultValue, selector, selectorFamily } from "recoil";
import { v4 as uuid } from "uuid";
import { getGridCustomRendererFailoverForcedSubscription } from "../gridCustomRendererFailover";
import * as atoms from "./atoms";
import { config } from "./config";
import { dataset as datasetAtom } from "./dataset";
import { modalSample, modalSelector } from "./modal";
import { pathFilter } from "./pathFilters";
import {
  activeSchemaStageExclusions,
  taskSchemaStageExclusions,
} from "./schemaSettings.atoms";
// A separate import: Enterprise extends the import lines at the top
import type { GetRecoilValue } from "recoil";
import type { SelectionType } from "./types";
import { State } from "./types";
import { isPatchesView, SORT_VIEW_STAGE, view } from "./view";

const SORT_BY_SIMILARITY = "fiftyone.core.stages.SortBySimilarity";
const SORT_BY_STAGE = "fiftyone.core.stages.SortBy";

/** Stable grid order when neither the view nor the sort dropdown sets one. */
const STABLE_DEFAULT_SORT_BY = {
  field_or_expr: "id",
  reverse: false,
  create_index: false,
};

export const datasetName = graphQLSyncFragmentAtom<
  datasetFragment$key,
  string | null
>(
  {
    fragments: [datasetFragment],
    keys: ["dataset"],
    read: (dataset) => {
      return dataset?.name || null;
    },
    default: null,
    selectorEffect: true,
  },
  {
    key: "datasetName",
  },
);

export const datasetId = graphQLSyncFragmentAtom<
  datasetFragment$key,
  string | null
>(
  {
    fragments: [datasetFragment],
    keys: ["dataset"],
    read: ({ datasetId }) => datasetId,
    default: null,
  },
  {
    key: "datasetId",
  },
);

export const isNotebook = selector<boolean>({
  key: "isNotebook",
  get: () => {
    const params = new URLSearchParams(window.location.search);

    return Boolean(params.get("notebook"));
  },
});

export const stateSubscription = selector<string>({
  key: "stateSubscription",
  get: () => {
    const forcedSubscription =
      getGridCustomRendererFailoverForcedSubscription();

    if (forcedSubscription) {
      return forcedSubscription;
    }

    const params = new URLSearchParams(window.location.search);

    return params.get("subscription") || uuid();
  },
});

export const mediaTypeSelector = selector({
  key: "mediaTypeSelector",
  get: ({ get }) => get(datasetAtom)?.mediaType,
  cachePolicy_UNSTABLE: {
    eviction: "most-recent",
  },
});

export const parentMediaTypeSelector = selector({
  key: "parentMediaTypeSelector",
  get: ({ get }) => get(datasetAtom)?.parentMediaType,
  cachePolicy_UNSTABLE: {
    eviction: "most-recent",
  },
});

export const isVideoDataset = selector({
  key: "isVideoDataset",
  get: ({ get }) => get(atoms.mediaType) === "video",
});

export const isMultimodalDataset = selector({
  key: "isMultimodalDataset",
  get: ({ get }) => get(atoms.mediaType) === "multimodal",
});

export const is3DDataset = selector({
  key: "is3DDataset",
  get: ({ get }) => is3d(get(atoms.mediaType)),
});

export const timeZone = selector<string>({
  key: "timeZone",
  get: ({ get }) => {
    return get(config)?.timezone || "UTC";
  },
});

export const appConfigDefault = selectorFamily<
  any,
  { key: string; modal: boolean }
>({
  key: "appConfigDefault",
  get:
    ({ modal, key }) =>
    ({ get }) => {
      if (modal) {
        return get(appConfigDefault({ modal: false, key }));
      }

      return get(config)[key];
    },
});

export const appConfigOption = atomFamily<any, { key: string; modal: boolean }>(
  {
    key: "appConfigOptions",
    default: appConfigDefault,
  },
);

export const datasetAppConfig = graphQLSyncFragmentAtom<
  datasetAppConfigFragment$key,
  datasetAppConfigFragment$data
>(
  {
    fragments: [datasetFragment, datasetAppConfigFragment],
    keys: ["dataset", "appConfig"],
    read: (data) => data,
    default: null,
  },
  {
    key: "datasetAppConfig",
  },
);

export const activeFieldsConfig = selector({
  key: "activeFieldsConfig",
  get: ({ get }) => get(datasetAppConfig)?.activeFields,
});

export const disableFrameFiltering = selector<boolean>({
  key: "disableFrameFiltering",
  get: ({ get }) => {
    const datasetDisableFrameFiltering =
      get(datasetAppConfig)?.disableFrameFiltering;
    const globalDisableFrameFiltering = Boolean(
      get(appConfigOption({ modal: true, key: "disableFrameFiltering" })),
    );

    return datasetDisableFrameFiltering !== null
      ? datasetDisableFrameFiltering
      : globalDisableFrameFiltering;
  },
});

export const dynamicGroupsTargetFrameRate = selector<number>({
  key: "dynamicGroupsTargetFrameRate",
  get: ({ get }) => {
    return get(datasetAppConfig)?.dynamicGroupsTargetFrameRate ?? 30;
  },
});

export const defaultTargets = selector({
  key: "defaultTargets",
  get: ({ get }) => {
    return get(datasetAtom)?.defaultMaskTargets || {};
  },
  cachePolicy_UNSTABLE: {
    eviction: "most-recent",
  },
});

export const targets = selector({
  key: "targets",
  get: ({ get }) => {
    const defaults = get(datasetAtom)?.defaultMaskTargets || {};
    const labelTargets = get(datasetAtom)?.maskTargets || {};
    return {
      defaults,
      fields: labelTargets,
    };
  },
  cachePolicy_UNSTABLE: {
    eviction: "most-recent",
  },
});

export const getSkeleton = selector<(field: string) => KeypointSkeleton | null>(
  {
    key: "getSkeleton",
    get: ({ get }) => {
      const dataset = get(datasetAtom);

      const skeletons = dataset.skeletons.reduce((acc, { name, ...rest }) => {
        acc[name] = rest;
        return acc;
      }, {});

      return (field: string) => skeletons[field] || dataset.defaultSkeleton;
    },
  },
);

export const skeleton = selectorFamily<KeypointSkeleton | null, string>({
  key: "skeleton",
  get:
    (field) =>
    ({ get }) => {
      return get(getSkeleton)(field);
    },
});

export const getTarget = selector({
  key: "getTarget",
  get: ({ get }) => {
    const { defaults, fields } = get(targets);
    return (field, target) => {
      let maskTargets;
      if (field in fields) {
        maskTargets = fields[field];
      } else {
        maskTargets = defaults;
      }

      if (isRgbMaskTargets(maskTargets)) {
        const maskTargetTuple = Object.entries(maskTargets).find(
          ([_, el]) => el.intTarget === target,
        );

        if (maskTargetTuple) {
          return maskTargetTuple[1].label;
        }
      }

      return maskTargets[target];
    };
  },
  cachePolicy_UNSTABLE: {
    eviction: "most-recent",
  },
});

export const selectedLabelMap = selector<State.SelectedLabelMap>({
  key: "selectedLabelMap",
  get: ({ get }) => {
    return get(atoms.selectedLabels).reduce(
      (acc, { labelId, ...label }) => ({
        [labelId]: label,
        ...acc,
      }),
      {},
    );
  },
  set: ({ set }, newValue) => {
    if (newValue instanceof DefaultValue) {
      newValue = {};
    }

    set(
      atoms.selectedLabels,
      Object.entries(newValue).map(([labelId, label]) => ({
        ...label,
        labelId,
      })),
    );
  },
});

export const selectedLabelIds = selector<Set<string>>({
  key: "selectedLabelIds",
  get: ({ get }) => {
    const labels = get(selectedLabelMap);
    return new Set(Object.keys(labels));
  },
});

export const selectedLabelTypes = selector<Record<string, SelectionType>>({
  key: "selectedLabelTypes",
  get: ({ get }) => {
    const labels = get(selectedLabelMap);
    const types: Record<string, SelectionType> = {};
    for (const [labelId, label] of Object.entries(labels)) {
      types[labelId] = label.type === "alt" ? "alt" : "default";
    }
    return types;
  },
});

export const anyTagging = selector<boolean>({
  key: "anyTagging",
  get: ({ get }) => {
    const values = [];
    [true, false].forEach((i) =>
      [true, false].forEach((j) => {
        values.push(get(atoms.tagging({ modal: i, labels: j })));
      }),
    );
    return values.some((v) => v);
  },
  set: ({ set }, value) => {
    [true, false].forEach((i) =>
      [true, false].forEach((j) => {
        set(atoms.tagging({ modal: i, labels: j }), value);
      }),
    );
  },
  cachePolicy_UNSTABLE: {
    eviction: "most-recent",
  },
});

export const hiddenLabelsArray = selector({
  key: "hiddenLabelsArray",
  get: ({ get }) => {
    return Object.entries(get(atoms.hiddenLabels)).map(([labelId, data]) => ({
      labelId,
      ...data,
    }));
  },
});

export const hiddenLabelIds = selector({
  key: "hiddenLabelIds",
  get: ({ get }) => {
    return new Set(Object.keys(get(atoms.hiddenLabels)));
  },
});

export const pathHiddenLabelsMap = selector<{
  [sampleId: string]: { [field: string]: string[] };
}>({
  key: "pathHiddenLabelsMap",
  get: ({ get }) => {
    const hidden = get(atoms.hiddenLabels);

    const result = {};

    Object.entries(hidden).forEach(([labelId, { sampleId, field }]) => {
      if (!result[sampleId]) {
        result[sampleId] = {};
      }

      if (!result[sampleId][field]) {
        result[sampleId][field] = [];
      }

      result[sampleId][field].push(labelId);
    });

    return result;
  },
  set: ({ get, set }, value) => {
    const labels = get(atoms.hiddenLabels);
    const newLabels: State.SelectedLabelMap = {};

    for (const sampleId in value) {
      for (const field in value[sampleId]) {
        for (let i = 0; i < value[sampleId][field].length; i++) {
          const labelId = value[sampleId][field][i];
          newLabels[labelId] = labels[labelId];
        }
      }
    }

    set(atoms.hiddenLabels, newLabels);
  },
  cachePolicy_UNSTABLE: {
    eviction: "most-recent",
  },
});

export const hiddenFieldLabels = selectorFamily<string[], string>({
  key: "hiddenFieldLabels",
  get:
    (fieldName) =>
    ({ get }) => {
      const labels = get(atoms.hiddenLabels);
      const {
        sample: { _id },
      } = get(modalSample);

      if (_id) {
        return Object.entries(labels)
          .filter(
            ([_, { sampleId: id, field }]) => _id === id && field === fieldName,
          )
          .map(([labelId]) => labelId);
      }
      return [];
    },
  cachePolicy_UNSTABLE: {
    eviction: "most-recent",
  },
});

// sort_by_similarity has no server-side index for this backend
const MULTIMODAL_SIMILARITY = "multimodal";

export type Method = {
  key: string;
  supportsPrompts: boolean;
  maxK: number;
  supportsLeastSimilarity: boolean;
};

export const similarityMethods = selector<{
  patches: [Method, string][];
  samples: Method[];
}>({
  key: "similarityMethods",
  get: ({ get }) => {
    const methods = get(datasetAtom)?.brainMethods || [];

    return methods
      .filter(
        ({ config: { type, cls, method } }) =>
          (type == "similarity" || cls.toLowerCase().includes("similarity")) &&
          method !== MULTIMODAL_SIMILARITY,
      )
      .reduce(
        (
          { patches, samples },

          {
            config: {
              patchesField,
              supportsPrompts,
              supportsLeastSimilarity,
              maxK,
            },
            key,
          },
        ) => {
          if (patchesField) {
            patches.push([
              { key, supportsPrompts, supportsLeastSimilarity, maxK },
              patchesField,
            ]);
          } else {
            samples.push({
              key,
              supportsPrompts,
              supportsLeastSimilarity,
              maxK,
            });
          }
          return { patches, samples };
        },
        { patches: [], samples: [] },
      );
  },
  cachePolicy_UNSTABLE: {
    eviction: "most-recent",
  },
});

export const extendedStagesUnsorted = selector({
  key: "extendedStagesUnsorted",
  get: ({ get }) => {
    const extendedSelection = get(atoms.extendedSelection);
    const sampleIds = extendedSelection?.selection;
    const spatialSelection = extendedSelection?.spatialSelection;
    const extendedSelectionOverrideStage = get(
      atoms.extendedSelectionOverrideStage,
    );

    if (extendedSelectionOverrideStage) {
      return extendedSelectionOverrideStage;
    }

    if (spatialSelection) {
      return {
        "fiftyone.core.stages.GeoWithin": {
          boundary: spatialSelection.polygon,
          location_field: spatialSelection.field,
          strict: true,
          create_index: false,
        },
      };
    }
    return {
      "fiftyone.core.stages.Select":
        sampleIds && sampleIds.length
          ? { sample_ids: sampleIds, ordered: false }
          : undefined,
    };
  },
});

/**
 * The `ExcludeFields` extended stage combining the user's Field
 * Visibility selection with the given schema-policy exclusions.
 * Extended stages are applied server-side to grid / aggregation queries
 * but never render in the view bar — exactly the silent channel a stage
 * policy needs.
 */
const exclusionStage = (
  fvStage: { cls?: string; kwargs?: { field_names?: string[] } } | null,
  excluded: string[] | null,
) => {
  const names = new Set<string>([
    ...(fvStage?.cls ? (fvStage.kwargs?.field_names ?? []) : []),
    ...(excluded ?? []),
  ]);
  if (!names.size) {
    return {};
  }
  return {
    [fvStage?.cls ?? "fiftyone.core.stages.ExcludeFields"]: {
      field_names: [...names],
      _allow_missing: true,
    },
  };
};

/**
 * Field Visibility plus the schema-policy exclusions the client is
 * responsible for (`activeSchemaStageExclusions`: the full union for
 * MANAGE viewers, the Explore lens only for viewers the server already
 * enforces).
 */
const fieldExclusionStage = selector({
  key: "fieldExclusionStage",
  get: ({ get }) =>
    exclusionStage(get(fieldVisibilityStage), get(activeSchemaStageExclusions)),
});

/** Like `fieldExclusionStage`, without the Explore lens (the grid's). */
const gridFieldExclusionStage = selector({
  key: "gridFieldExclusionStage",
  get: ({ get }) =>
    exclusionStage(get(fieldVisibilityStage), get(taskSchemaStageExclusions)),
});

const withSimilarityOrSort = (
  get: GetRecoilValue,
  exclusion: object,
  sorted: boolean,
) => {
  const sort = get(gridSortBy);
  const similarity = get(atoms.similarityParameters);
  const rest: object = { ...exclusion };

  if (similarity) {
    rest[SORT_BY_SIMILARITY] = similarity;
  } else if (sorted && sort) {
    rest[SORT_BY_STAGE] = {
      field_or_expr: sort.field,
      reverse: sort.descending,
      create_index: false,
    };
  } else if (sorted) {
    const viewHasSort = get(view).some(
      (stage) =>
        stage._cls === SORT_VIEW_STAGE || stage._cls === SORT_BY_SIMILARITY,
    );
    if (!viewHasSort) {
      rest[SORT_BY_STAGE] = STABLE_DEFAULT_SORT_BY;
    }
  }

  return {
    ...get(extendedStagesUnsorted),
    ...rest,
  };
};

export const extendedStages = selector({
  key: "extendedStages",
  get: ({ get }) => withSimilarityOrSort(get, get(fieldExclusionStage), true),
});

export const extendedStagesNoSort = selector({
  key: "extendedStagesNoSort",
  get: ({ get }) => withSimilarityOrSort(get, get(fieldExclusionStage), false),
});

/**
 * The extended stages of the grid's sample query: `extendedStages` without
 * the Explore lens, whose hidden fields the grid leaves out of what it
 * draws instead (see `taskSchemaStageExclusions`).
 */
export const gridExtendedStages = selector({
  key: "gridExtendedStages",
  get: ({ get }) =>
    withSimilarityOrSort(get, get(gridFieldExclusionStage), true),
});

/** `gridExtendedStages` without the grid sort. */
export const gridExtendedStagesNoSort = selector({
  key: "gridExtendedStagesNoSort",
  get: ({ get }) =>
    withSimilarityOrSort(get, get(gridFieldExclusionStage), false),
});

export const selectedPatchIds = selectorFamily({
  key: "selectedPatchIds",
  get:
    (patchesField) =>
    ({ get }) => {
      const modal = get(modalSelector);
      const isPatches = get(isPatchesView);
      const selectedSamples = get(atoms.selectedSamples);
      const selectedSampleObjects = get(atoms.selectedSampleObjects);

      if (isPatches || modal) {
        return new Set(selectedSamples.keys());
      }
      let patchIds: string[] = [];
      for (const sampleId of Array.from(selectedSamples.keys())) {
        if (selectedSampleObjects.has(sampleId)) {
          const sample = selectedSampleObjects.get(sampleId);
          patchIds = [
            ...patchIds,
            ...getLabelIdsFromSample(
              sample,
              patchesField,
              get(pathFilter(false)),
            ),
          ];
        }
      }
      return new Set(patchIds);
    },
});

export const selectedPatchSamples = selector({
  key: "selectedPatchSamples",
  get: ({ get }) => {
    const isPatches = get(isPatchesView);
    const selectedPatches = get(atoms.selectedSamples);
    const selectedSampleObjects = get(atoms.selectedSampleObjects);

    if (isPatches) {
      let sampleIds: string[] = [];
      for (const patchId of Array.from(selectedPatches.keys())) {
        if (selectedSampleObjects.has(patchId)) {
          const sample = selectedSampleObjects.get(patchId);
          sampleIds = [...sampleIds, sample?._sample_id as unknown as string];
        }
      }
      return new Set(sampleIds);
    } else {
      return new Set();
    }
  },
});

function getLabelIdsFromSample(sample, path, matchesFilter) {
  const labelIds = [];
  const labelContainer = sample[path] || {};
  const containerKeys = Object.keys(labelContainer);
  const targetKey = Array.isArray(containerKeys)
    ? containerKeys[0]
    : "detections";
  const fullPath = [path, targetKey];
  const labels = Array.isArray(labelContainer[targetKey])
    ? labelContainer[targetKey]
    : [];

  for (const label of labels) {
    if (matchesFilter(fullPath.join("."), label)) labelIds.push(label.id);
  }

  return labelIds;
}

export const hasSelectedLabels = selector<boolean>({
  key: "hasSelectedLabels",
  get: ({ get }) => {
    const selected = get(selectedLabelIds);
    return selected.size > 0;
  },
});

export const hasSelectedSamples = selector<boolean>({
  key: "hasSelectedSamples",
  get: ({ get }) => {
    const selected = get(atoms.selectedSamples);
    return selected.size > 0;
  },
});

export const frameFieldsList = selector({
  key: "frameFieldsList",
  get: ({ get }) => {
    const fields = get(atoms.frameFields);
    return fields.map((f) => `frames.${f.path}`);
  },
});

export const isFrameField = selectorFamily({
  key: "isFrameField",
  get:
    (path: string) =>
    ({ get }) =>
      get(frameFieldsList).some((p) => path.startsWith(p)),
});
