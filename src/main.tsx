import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { Menu } from "./components/menu/Menu";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Menu />
  </StrictMode>
);
