# Backend

Server-side code, split into two independently-deployable pieces (see the
architecture diagram in the root [README.md](../../README.md)):

- [`api/`](api/README.md) — the API service (auth, projects, job
  orchestration). Planned stack: FastAPI.
- [`plan-worker/`](plan-worker/README.md) — the background worker that
  parses an uploaded floor plan (CV + geometry) into a glTF 3D scene.
  Planned stack: Python (OpenCV, shapely, trimesh/pygltflib).

These are kept separate because plan parsing is slow, CPU-heavy, and
asynchronous, while the API service handles quick request/response work.

Currently empty — implementation has not started; see Milestone 1 in the
root README.
