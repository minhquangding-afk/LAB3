import { useContext } from "react";
import ThemeContext from "./ThemeContext.jsx";
import StudentManagement from "./StudentManagement_component/StudentManagement.jsx";
import "./App.css";

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <main className="app-shell">
      <StudentManagement theme={theme} onToggleTheme={toggleTheme} />
    </main>
  );
}

export default App;