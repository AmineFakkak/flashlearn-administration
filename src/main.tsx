// Fichier principal dyal l'app
// Hna kaybdaw l'application w kanwrappiw b ThemeProvider
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { ThemeProvider } from '@/components/theme-provider'

createRoot(document.getElementById("root")!).render(
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
    <App />
  </ThemeProvider>
);
