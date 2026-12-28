"""
Tests for the COCO import helpers.

| Copyright 2017-2026, Voxel51, Inc.
| `voxel51.com <https://voxel51.com/>`_
|
"""

from unittest import mock

import fiftyone.utils.coco as fouc

CATEGORIES = [
    {"id": 1, "name": "cat", "supercategory": "animal"},
    {"id": 2, "supercategory": "vehicle"},
]


class TestCOCOCategoriesWithoutName:
    """A category with no ``name`` is labeled by its ID."""

    def test_parse_coco_categories(self):
        classes_map, supercategory_map = fouc.parse_coco_categories(CATEGORIES)

        assert classes_map == {1: "cat", 2: "2"}
        assert supercategory_map == {"cat": CATEGORIES[0], "2": CATEGORIES[1]}

    def test_detection_label_and_supercategory(self):
        d = {
            "images": [
                {"id": 7, "file_name": "a.jpg", "width": 100, "height": 50}
            ],
            "categories": CATEGORIES,
            "annotations": [
                {
                    "id": 1,
                    "image_id": 7,
                    "category_id": 2,
                    "bbox": [10, 10, 20, 20],
                }
            ],
        }

        (
            _,
            classes_map,
            supercategory_map,
            _,
            annotations,
        ) = fouc._parse_coco_detection_annotations(d)
        detection = annotations[7][0].to_detection(
            (100, 50),
            classes_map=classes_map,
            supercategory_map=supercategory_map,
        )

        assert detection.label == "2"
        assert detection["supercategory"] == "vehicle"

    def test_add_coco_labels(self):
        collection = mock.MagicMock()
        collection.__len__.return_value = 1
        collection.values.return_value = ([100], [50])
        predictions = [
            {"image_id": 1, "category_id": 2, "bbox": [10, 10, 20, 20]}
        ]

        fouc.add_coco_labels(
            collection, "predictions", predictions, CATEGORIES
        )

        (_, (labels,)), _ = collection.set_values.call_args
        assert [d.label for d in labels.detections] == ["2"]
