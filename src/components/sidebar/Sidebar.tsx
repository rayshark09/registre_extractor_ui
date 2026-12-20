
import FileList from "./FileList";
import { useTheme } from "../../context/ThemeContext";
import { Palette } from "lucide-react";

function Sidebar() {
  const context = useTheme()
  return (
    <aside className="sidebar" aria-label="Barre latérale">
      <div className="sidebar__header">
        <div className="sidebar__brand">
          <div className="sidebar__logo">D</div>

          <div className="sidebar__brand-info">
            <h1>Data Extractor</h1>
            <span>Extraction de données</span>
          </div>
        </div>
      </div>

      <div className="sidebar__content">
        <FileList />
      </div>

      <div className="sidebar__footer">
        <span>Version démo</span>
        <button onClick={context.toggleTheme}><Palette size={20}/></button>
      </div>
    </aside>
  );
}

export default Sidebar;
