import type { Project } from "../types/project";

/** Downloads a project as a standalone .json file the user can back up or share. */
export function downloadProjectJson(project: Project) {
  const blob = new Blob([JSON.stringify(project, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${project.name.replace(/\s+/g, "-").toLowerCase()}.idh.json`;
  link.click();
  URL.revokeObjectURL(url);
}

/** Reads a previously-exported project JSON file back into a Project object. */
export function readProjectJsonFile(file: File): Promise<Project> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const project = JSON.parse(reader.result as string) as Project;
        resolve(project);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
}

/** Reads a file (e.g. an uploaded floor plan) as a data URL, for local preview/storage. */
export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
