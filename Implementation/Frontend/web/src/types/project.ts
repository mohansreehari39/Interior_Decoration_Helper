/** A furniture/decor item the user wants sized for the interior designer. */
export interface DimensionItem {
  id: string;
  name: string;
  category?: string;
  widthCm: number;
  heightCm: number;
  depthCm: number;
  notes?: string;
}

/**
 * A single house/apartment project. This is the local persistence unit —
 * saved as JSON, either in localStorage or as a downloadable file.
 */
export interface Project {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  /** Name of the uploaded floor-plan file, once upload/parsing exists. */
  floorPlanFileName?: string;
  /** Data URL of the uploaded floor plan, kept for preview until real parsing exists. */
  floorPlanImageDataUrl?: string;
  dimensionItems: DimensionItem[];
}

export function createEmptyProject(name: string): Project {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    name,
    createdAt: now,
    updatedAt: now,
    dimensionItems: [],
  };
}
