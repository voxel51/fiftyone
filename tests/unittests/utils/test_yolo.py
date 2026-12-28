"""
Tests for the YOLO import helpers.

| Copyright 2017-2026, Voxel51, Inc.
| `voxel51.com <https://voxel51.com/>`_
|
"""

import pytest

import fiftyone.utils.yolo as fouy

CLASSES = ["cat", "dog"]
SQUARE = "1 0.1 0.2 0.5 0.2 0.5 0.6 0.1 0.6"
TRIANGLE = "0 0.1 0.2 0.5 0.2 0.5 0.6"


def _load(tmp_path, *rows, **kwargs):
    txt_path = tmp_path / "labels.txt"
    txt_path.write_text("\n".join(rows))
    return fouy.load_yolo_annotations(str(txt_path), CLASSES, **kwargs)


def test_polygon_with_confidence_as_polyline(tmp_path):
    polylines = _load(
        tmp_path, SQUARE + " 0.91", TRIANGLE + " 0.75", label_type="polylines"
    ).polylines

    assert [p.label for p in polylines] == ["dog", "cat"]
    assert [p.confidence for p in polylines] == [0.91, 0.75]
    assert polylines[0].points == [
        [[0.1, 0.2], [0.5, 0.2], [0.5, 0.6], [0.1, 0.6]]
    ]
    assert polylines[1].points == [[[0.1, 0.2], [0.5, 0.2], [0.5, 0.6]]]


def test_polygon_with_confidence_as_detection(tmp_path):
    detection = _load(tmp_path, SQUARE + " 0.91").detections[0]

    assert detection.label == "dog"
    assert detection.confidence == 0.91
    assert detection.bounding_box == pytest.approx([0.1, 0.2, 0.4, 0.4])


def test_polygon_with_confidence_as_instance(tmp_path):
    detection = _load(
        tmp_path,
        SQUARE + " 0.91",
        label_type="instances",
        frame_size=(100, 100),
    ).detections[0]

    assert detection.confidence == 0.91
    assert detection.bounding_box == pytest.approx([0.1, 0.2, 0.4, 0.4])
    assert detection.get_mask().any()


@pytest.mark.parametrize("label_type", ["detections", "polylines"])
def test_rows_without_a_polygon_confidence_are_unchanged(tmp_path, label_type):
    labels = _load(
        tmp_path,
        "0 0.5 0.5 0.2 0.2",
        "0 0.5 0.5 0.2 0.2 0.8",
        SQUARE,
        label_type=label_type,
    )

    assert [l.confidence for l in labels[label_type]] == [None, 0.8, None]
