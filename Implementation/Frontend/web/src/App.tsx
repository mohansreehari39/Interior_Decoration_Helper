import { Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { ViewerPage } from "./pages/ViewerPage";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/viewer/:projectId" element={<ViewerPage />} />
    </Routes>
  );
}
