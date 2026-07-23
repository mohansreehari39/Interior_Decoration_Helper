/**
 * Placeholder for the drag-and-drop object library (Milestone 3). Kept as
 * a real panel now so the viewer layout doesn't need to be reshuffled once
 * the library exists.
 */
export function LibraryPanel() {
  return (
    <div className="panel">
      <h2 className="panel__title">Object library</h2>
      <p className="panel__hint">
        Coming in a later milestone: browse furniture/decor models, drag them
        into the scene, and position them in the walkthrough.
      </p>
      <div className="library-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="library-grid__placeholder" />
        ))}
      </div>
    </div>
  );
}
