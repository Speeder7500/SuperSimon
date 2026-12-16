import { createRoot } from "react-dom/client";
import { App } from "./app.tsx";

// React draws the App component inside <div id="root"> of index.html.
const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);