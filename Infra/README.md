# Infra

Local development and deployment configuration: how to run the whole stack
(web app, API, worker, Postgres, Redis, object storage) together.

Expect content such as:

- `docker-compose.yml` for local dev (Postgres, Redis, MinIO/S3-compatible
  storage, the API and worker services)
- Environment variable templates (`.env.example`)
- Deployment configs, once there's somewhere to deploy to

Currently empty — added ahead of time as the intended home for this, per
the repo layout in the root [README.md](../README.md).
