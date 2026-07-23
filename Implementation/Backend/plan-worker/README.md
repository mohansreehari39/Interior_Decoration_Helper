# plan-worker

The background worker that turns an uploaded 2D floor plan into a 3D scene.

Planned pipeline:

1. Preprocess the source image (denoise, deskew)
2. Detect walls/rooms/openings via classical CV (edge/line detection,
   contour analysis) — later upgradeable to a trained segmentation model
3. Reconstruct a 2D polygon graph of rooms and walls
4. Extrude walls/floor/ceiling to 3D, with door/window openings
5. Export the result as a glTF/GLB scene and write it to object storage

Planned stack: Python, OpenCV, shapely (geometry), trimesh or pygltflib
(glTF export).

Currently empty — this is the core of Milestone 1 and not yet implemented.
