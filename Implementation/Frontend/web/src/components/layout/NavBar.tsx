import { Link } from "react-router-dom";
import type { Project } from "../../types/project";

interface NavBarProps {
  project?: Project | null;
}

export function NavBar({ project }: NavBarProps) {
  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        Interior Decoration Helper
      </Link>
      {project && <span className="navbar__project">{project.name}</span>}
    </header>
  );
}
