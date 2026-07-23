# Interior Decoration Helper

Turn a 2D floor plan into an explorable 3D interior. Upload a floor plan (and
optionally the compass orientation of the apartment), get back a 3D
reconstruction of the empty house, walk through it in the browser, and
eventually furnish it by dragging and dropping objects from a library
(downloaded images/models or your own).

This is an early-stage personal project. This README is the skeleton: vision,
architecture, and milestone plan. Implementation has not started yet.

## Vision

1. Upload a floor plan image/PDF (+ optional north direction, wall heights,
   scale reference).
2. System parses the plan into a structured model: rooms, walls, doors,
   windows, dimensions.
3. System generates a 3D scene from that model (empty shell — walls, floors,
   ceiling, openings).
4. User gets a first-person / orbit walkthrough of the empty house in a web
   browser.
5. (Later) User drags furniture/decor objects from a library onto the plan
   or directly in 3D, positions/rotates/scales them, and re-walks the space
   furnished.
6. (Later) Save/share layouts, swap objects, try color/material variants.

## High-level architecture

Three logical layers, built as a monorepo so plan-parsing logic and the 3D
renderer can evolve independently but ship together.

```mermaid
flowchart TB
    Web["Web App<br/>Next.js / React + R3F<br/>upload UI · viewer · drag-drop editor (M3+)"]
    API["API Service<br/>FastAPI or Node/Nest<br/>auth · projects · jobs"]
    Worker["Plan-Processing Worker<br/>Python: CV + geometry<br/>image → wall/room graph → glTF scene generator"]
    Storage["Object Storage (S3/GCS)<br/>raw plan · scene.gltf · object library assets"]
    DB["Postgres (metadata)<br/>projects · rooms · objects · placements"]

    Web -->|"REST/GraphQL + signed asset URLs"| API
    API -->|"enqueue job"| Worker
    Worker -->|"writes"| Storage
    API --> DB
    Web -->|"reads scene/assets"| Storage
```

**Why this split:** floor-plan parsing (computer vision + geometry
reconstruction) is CPU-heavy, Python-friendly work best done as an async
background job, not inline in a request. The web app should only ever deal
with a finished 3D scene (glTF/GLB) plus structured metadata — it should
never need to know how that scene was derived from a raster image.

### Suggested stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | **Next.js + React**, **Three.js via react-three-fiber**, `@react-three/drei` for camera/controls helpers | R3F is the most mature way to do interactive 3D + DOM UI (drag-drop panels, upload forms) in one app. Avoids hand-rolled WebGL. |
| Walkthrough controls | `PointerLockControls` / `FirstPersonControls` from drei, plus orbit mode | Cheap to get both FPS-style walk and orbit/dollhouse view from the same scene. |
| API | **FastAPI** (Python) | Same language as the CV/geometry worker; simplifies shared types (Pydantic) and lets the API and worker share code without a cross-language boundary. |
| Plan parsing / CV | Python: **OpenCV** for image preprocessing (denoise, deskew), a wall/room-segmentation model (start rule-based with contour + Hough-line detection, upgrade to a trained model like CubiCasa5k-style semantic segmentation later) | Rule-based CV gets a v1 working on clean, simple plans without needing training data or GPUs; the trained-model upgrade is an explicit later milestone. |
| Geometry → 3D | Python: turn parsed wall segments into a 2D polygon graph (e.g. via `shapely`), extrude to 3D walls, export **glTF/GLB** (`trimesh` or `pygltflib`) | glTF is the standard interchange format Three.js consumes natively — no runtime conversion needed. |
| Job queue | **Redis + RQ/Celery** (or a lightweight alternative like SQS if cloud-hosted) | Plan parsing is slow (seconds) and shouldn't block the HTTP request. |
| Storage | S3-compatible object storage for images/glTF/object-library assets | Standard, decouples large binary assets from the DB. |
| Database | **Postgres** | Structured metadata: projects, parsed rooms/walls, object-library entries, placements (position/rotation/scale + object ref). |
| Auth | Start with none / single-user local mode; add simple email auth (e.g. Auth.js) once there's a reason to have multiple users | No point building multi-tenant auth before there's a second user. |
| 3D object library (M3+) | glTF/GLB assets, tagged with category/dimensions; support importing from free sources (e.g. Poly Pizza, Sketchfab CC assets) or user-authored models | glTF again, for consistency with the generated house shell. |

### Data model (sketch, will evolve)

- `Project` — one apartment/house
- `FloorPlan` — uploaded source image + parsed status + orientation
- `Room` — polygon, name/type, floor level
- `Wall` — start/end point, height, thickness, openings (doors/windows)
- `Scene` — generated glTF reference tied to a FloorPlan version
- `Object` (M3+) — library asset: glTF/GLB, thumbnail, category, real-world dimensions
- `Placement` (M3+) — Object + Scene + transform (position, rotation, scale)

## Repo layout

```
/Arch                          # architecture docs, diagrams, decision records
/Design                        # product/UX design material
/Implementation
  /Backend
    /api                       # FastAPI service
    /plan-worker                # CV + geometry-reconstruction background worker
  /Frontend
    /web                       # Next.js + R3F frontend
/Test                          # test plans, sample plans, QA checklists
/Infra                         # docker-compose for local dev; deployment configs later
```

Each folder has its own README describing what belongs there.

## Milestones

### M1 — Upload a plan, walk an empty 3D house
Goal: prove the core pipeline end-to-end on simple, clean floor plans.

- Web UI: upload a floor plan image (PNG/JPG/PDF) + optional north-direction input.
- Worker: preprocess image, detect walls/rooms via classical CV (edge/line
  detection + contour analysis), reconstruct a 2D polygon graph, extrude to
  3D walls/floor/ceiling with door/window openings.
- Export scene as glTF/GLB.
- Web viewer: load the glTF in a Three.js/R3F scene; support both
  first-person walk (pointer-lock + WASD) and orbit/dollhouse camera.
- No object library, no editing — just plan in, empty house walkthrough out.
- Success criteria: a handful of real floor plans (including yours) parse
  into a recognizable, walkable 3D shell with correct room proportions and
  door/window gaps.

### M2 — Plan-parsing accuracy & manual correction
Goal: make the pipeline trustworthy on messier real-world plans.

- Manual-correction UI: overlay detected walls/rooms on the source image so
  the user can nudge/add/delete wall segments before 3D generation
  (parsing will never be 100% automatic — this closes the gap).
- Support scale calibration (user marks a known dimension, e.g. a wall
  length) so real-world measurements are accurate.
- Handle multi-floor plans as separate linked scenes.
- Improve wall/room detection (evaluate a trained segmentation model vs.
  classical CV once there's a labeled test set).

### M3 — Object library & drag-and-drop placement
Goal: furnish the space.

- Object library: seed with a starter set of free/CC glTF furniture models,
  tagged by category and real-world size.
- UI: browse/search the library, drag an object onto a 2D top-down plan
  view or directly into the 3D scene.
- Transform controls: move/rotate/scale, snap-to-wall, collision/overlap
  hints.
- Persist placements per project; re-load a furnished scene.
- Basic material/color variants per object (e.g. sofa fabric color).

### M4 — Sharing, realism & polish
Goal: make it presentable and pleasant to use.

- Lighting/materials pass: realistic wall/floor textures, window daylight,
  configurable artificial lighting.
- Shareable read-only walkthrough links.
- Import your own 3D models into the library (glTF upload + validation).
- Performance: LOD/instancing for large object libraries, mobile support.
- Optional: measurements/export (e.g. shopping list of placed objects with
  dimensions).

## Status

Pre-implementation. The folder skeleton is in place (see [Repo
layout](#repo-layout)); no application code has been written yet.
