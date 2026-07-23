# api

The API service: the single entry point the web app talks to.

Planned responsibilities:

- Accept floor-plan uploads and store the raw file
- Enqueue plan-processing jobs for the [`plan-worker`](../plan-worker/README.md)
- Expose project/scene metadata (rooms, walls, generated glTF references)
- (Milestone 3+) Manage the object library and per-project placements
- (Later) Auth, once there's a reason for multiple users

Planned stack: FastAPI (Python), Postgres for metadata, Redis + RQ/Celery
for the job queue.

Currently empty — not yet implemented.
