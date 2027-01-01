"""
Unit tests for COCO polygon export precision.

| Copyright 2017-2026, Voxel51, Inc.
| `voxel51.com <https://voxel51.com/>`_
|
"""

import os

os.environ.setdefault("FIFTYONE_DISABLE_SERVICES", "1")

import unittest

import fiftyone as fo
import fiftyone.utils.coco as fouc


class COCOPolygonPrecisionTests(unittest.TestCase):
    def test_fractional_polygon_vertices_survive_round_trip(self):
        polygon = [28.25, 1.25, 28.75, 1.25, 28.75, 7.75, 28.25, 7.75]
        obj = fouc.COCOObject(category_id=1, segmentation=[polygon])
        label = obj.to_polyline((100, 16))
        metadata = fo.ImageMetadata(width=100, height=16)

        exported = fouc.COCOObject.from_label(label, metadata).segmentation

        self.assertEqual(len(exported), 1)
        self.assertEqual(len(exported[0]), len(polygon))
        for actual, expected in zip(exported[0], polygon):
            self.assertAlmostEqual(actual, expected, places=6)

    def test_whole_pixel_vertex_is_not_shifted_by_normalization(self):
        polygon = [29.0, 1.0, 40.0, 1.0, 40.0, 7.0, 29.0, 7.0]
        obj = fouc.COCOObject(category_id=1, segmentation=[polygon])
        label = obj.to_polyline((100, 16))
        metadata = fo.ImageMetadata(width=100, height=16)

        exported = fouc.COCOObject.from_label(label, metadata).segmentation

        self.assertEqual(exported[0][0], 29.0)


if __name__ == "__main__":
    unittest.main()
