# CLAUDE.md

## Diagrams

Prefer **Mermaid** diagrams over ASCII art in all documentation (READMEs,
Arch/, Design/, etc.). Mermaid renders natively on GitHub and is easier to
maintain than hand-drawn ASCII boxes.

## Commit message rules

These rules are mandatory for every commit to this repo, whether made by a
human or an agent.

1. Title starts with `idh: ` followed by a summary under 40 characters.
2. Body lines each start with `-` and are under 80 characters.
3. Prefer individual bullet lines over paragraphs.
4. Do not add a `Co-Authored-By: Claude ...` trailer to commits in this repo.

Example:

```
idh: add build system and subject folders

- add worker service to parse floor plans into glTF scenes
- add web app skeleton with react-three-fiber viewer
- point generated assets to a common gitignored output/ folder
```
