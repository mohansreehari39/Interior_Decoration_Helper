import { useState } from "react";
import { useProjectStore } from "../../store/projectStore";
import type { Project } from "../../types/project";

interface DimensionPanelProps {
  project: Project;
}

const emptyForm = { name: "", category: "", widthCm: "", heightCm: "", depthCm: "", notes: "" };

/**
 * Lets the user record the dimensions of items they want an interior
 * designer to account for (e.g. "Dining table, 180 x 75 x 90 cm"), without
 * needing the full 3D object library yet.
 */
export function DimensionPanel({ project }: DimensionPanelProps) {
  const addDimensionItem = useProjectStore((s) => s.addDimensionItem);
  const removeDimensionItem = useProjectStore((s) => s.removeDimensionItem);
  const [form, setForm] = useState(emptyForm);

  const canSubmit =
    form.name.trim() !== "" &&
    form.widthCm !== "" &&
    form.heightCm !== "" &&
    form.depthCm !== "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    addDimensionItem(project.id, {
      name: form.name.trim(),
      category: form.category.trim() || undefined,
      widthCm: Number(form.widthCm),
      heightCm: Number(form.heightCm),
      depthCm: Number(form.depthCm),
      notes: form.notes.trim() || undefined,
    });
    setForm(emptyForm);
  };

  return (
    <div className="panel">
      <h2 className="panel__title">Dimensions for designer</h2>
      <p className="panel__hint">
        Record real-world sizes for pieces you're planning (e.g. a dining
        table) so they can be shared with an interior designer, even before
        the 3D object library exists.
      </p>

      <form className="dim-form" onSubmit={handleSubmit}>
        <input
          placeholder="Item name (e.g. Dining table)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Category (optional)"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <div className="dim-form__row">
          <input
            type="number"
            min="0"
            placeholder="Width (cm)"
            value={form.widthCm}
            onChange={(e) => setForm({ ...form, widthCm: e.target.value })}
          />
          <input
            type="number"
            min="0"
            placeholder="Height (cm)"
            value={form.heightCm}
            onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
          />
          <input
            type="number"
            min="0"
            placeholder="Depth (cm)"
            value={form.depthCm}
            onChange={(e) => setForm({ ...form, depthCm: e.target.value })}
          />
        </div>
        <textarea
          placeholder="Notes (optional)"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
        />
        <button type="submit" disabled={!canSubmit}>
          Add item
        </button>
      </form>

      <ul className="dim-list">
        {project.dimensionItems.length === 0 && (
          <li className="dim-list__empty">No items added yet.</li>
        )}
        {project.dimensionItems.map((item) => (
          <li key={item.id} className="dim-list__item">
            <div>
              <strong>{item.name}</strong>
              {item.category && <span className="dim-list__category"> · {item.category}</span>}
              <div className="dim-list__size">
                {item.widthCm} x {item.heightCm} x {item.depthCm} cm (W x H x D)
              </div>
              {item.notes && <div className="dim-list__notes">{item.notes}</div>}
            </div>
            <button
              className="dim-list__remove"
              onClick={() => removeDimensionItem(project.id, item.id)}
              aria-label={`Remove ${item.name}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
