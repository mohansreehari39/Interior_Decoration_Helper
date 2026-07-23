import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  createEmptyProject,
  type DimensionItem,
  type Project,
} from "../types/project";

interface ProjectStoreState {
  projects: Record<string, Project>;
  activeProjectId: string | null;

  createProject: (name: string) => string;
  deleteProject: (id: string) => void;
  setActiveProject: (id: string | null) => void;
  renameProject: (id: string, name: string) => void;
  setFloorPlan: (id: string, fileName: string, imageDataUrl?: string) => void;

  addDimensionItem: (
    projectId: string,
    item: Omit<DimensionItem, "id">,
  ) => void;
  updateDimensionItem: (
    projectId: string,
    itemId: string,
    patch: Partial<Omit<DimensionItem, "id">>,
  ) => void;
  removeDimensionItem: (projectId: string, itemId: string) => void;

  importProject: (project: Project) => void;
}

function touch(project: Project): Project {
  return { ...project, updatedAt: new Date().toISOString() };
}

export const useProjectStore = create<ProjectStoreState>()(
  persist(
    (set) => ({
      projects: {},
      activeProjectId: null,

      createProject: (name) => {
        const project = createEmptyProject(name);
        set((state) => ({
          projects: { ...state.projects, [project.id]: project },
          activeProjectId: project.id,
        }));
        return project.id;
      },

      deleteProject: (id) => {
        set((state) => {
          const projects = { ...state.projects };
          delete projects[id];
          const activeProjectId =
            state.activeProjectId === id ? null : state.activeProjectId;
          return { projects, activeProjectId };
        });
      },

      setActiveProject: (id) => set({ activeProjectId: id }),

      renameProject: (id, name) => {
        set((state) => {
          const project = state.projects[id];
          if (!project) return state;
          return {
            projects: {
              ...state.projects,
              [id]: touch({ ...project, name }),
            },
          };
        });
      },

      setFloorPlan: (id, fileName, imageDataUrl) => {
        set((state) => {
          const project = state.projects[id];
          if (!project) return state;
          return {
            projects: {
              ...state.projects,
              [id]: touch({
                ...project,
                floorPlanFileName: fileName,
                floorPlanImageDataUrl: imageDataUrl,
              }),
            },
          };
        });
      },

      addDimensionItem: (projectId, item) => {
        set((state) => {
          const project = state.projects[projectId];
          if (!project) return state;
          const newItem: DimensionItem = { ...item, id: crypto.randomUUID() };
          return {
            projects: {
              ...state.projects,
              [projectId]: touch({
                ...project,
                dimensionItems: [...project.dimensionItems, newItem],
              }),
            },
          };
        });
      },

      updateDimensionItem: (projectId, itemId, patch) => {
        set((state) => {
          const project = state.projects[projectId];
          if (!project) return state;
          return {
            projects: {
              ...state.projects,
              [projectId]: touch({
                ...project,
                dimensionItems: project.dimensionItems.map((item) =>
                  item.id === itemId ? { ...item, ...patch } : item,
                ),
              }),
            },
          };
        });
      },

      removeDimensionItem: (projectId, itemId) => {
        set((state) => {
          const project = state.projects[projectId];
          if (!project) return state;
          return {
            projects: {
              ...state.projects,
              [projectId]: touch({
                ...project,
                dimensionItems: project.dimensionItems.filter(
                  (item) => item.id !== itemId,
                ),
              }),
            },
          };
        });
      },

      importProject: (project) => {
        set((state) => ({
          projects: { ...state.projects, [project.id]: project },
          activeProjectId: project.id,
        }));
      },
    }),
    { name: "idh.projects" },
  ),
);

export function useActiveProject(): Project | null {
  const { projects, activeProjectId } = useProjectStore();
  return activeProjectId ? (projects[activeProjectId] ?? null) : null;
}
