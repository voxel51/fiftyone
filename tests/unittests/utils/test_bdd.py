"""
Tests for the BDD100K import and export helpers.

| Copyright 2017-2026, Voxel51, Inc.
| `voxel51.com <https://voxel51.com/>`_
|
"""

import pytest

import fiftyone.core.metadata as fom
import fiftyone.utils.bdd as foub

FRAME_SIZE = (1280, 720)


def _make_annotation():
    return {
        "name": "0001.jpg",
        "attributes": {"weather": "clear"},
        "labels": [
            {
                "id": 0,
                "category": "lane",
                "attributes": {"laneStyle": "dashed"},
                "poly2d": [
                    {
                        "types": "LLCC",
                        "closed": False,
                        "vertices": [
                            [64, 72],
                            [128, 144],
                            [192, 72],
                            [256, 0],
                        ],
                    },
                    {
                        "types": "LL",
                        "closed": True,
                        "vertices": [[0, 0], [640, 360]],
                    },
                ],
            }
        ],
    }


def _parse(extra_attrs):
    labels = foub._parse_bdd_annotation(
        _make_annotation(), FRAME_SIZE, extra_attrs
    )
    return labels["polylines"].polylines


class TestBDDPolylineTypes:
    """The per-vertex ``types`` of a ``poly2d`` must survive an import."""

    def test_types_are_imported(self):
        polylines = _parse(True)

        assert [p["types"] for p in polylines] == ["LLCC", "LL"]
        assert [p["laneStyle"] for p in polylines] == ["dashed", "dashed"]

    @pytest.mark.parametrize("extra_attrs", ["types", ["types"]])
    def test_types_can_be_selected(self, extra_attrs):
        polylines = _parse(extra_attrs)

        assert [p["types"] for p in polylines] == ["LLCC", "LL"]
        assert not any(p.has_field("laneStyle") for p in polylines)

    def test_types_can_be_excluded(self):
        polylines = _parse(False)

        assert not any(p.has_field("types") for p in polylines)

    def test_types_round_trip(self):
        labels = foub._parse_bdd_annotation(
            _make_annotation(), FRAME_SIZE, True
        )
        metadata = fom.ImageMetadata(width=1280, height=720)

        anno = foub._make_bdd_annotation(labels, metadata, "0001.jpg", True)

        poly2d = [p for obj in anno["labels"] for p in obj["poly2d"]]
        assert [p["types"] for p in poly2d] == ["LLCC", "LL"]
        assert [obj["attributes"] for obj in anno["labels"]] == [
            {"laneStyle": "dashed"},
            {"laneStyle": "dashed"},
        ]
