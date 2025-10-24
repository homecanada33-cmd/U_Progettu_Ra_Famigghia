// File JavaScript principale
import { memberDescriptions } from "../data/members.js";
import { PopupManager } from "./components/PopupManager.js";
import { GalleryManager } from "./components/GalleryManager.js";
import { SidebarManager } from "./components/SidebarManager.js";

// Inizializzazione dell'applicazione
document.addEventListener("DOMContentLoaded", () => {
  const popupManager = new PopupManager();
  const galleryManager = new GalleryManager(popupManager, memberDescriptions);
  const sidebarManager = new SidebarManager(popupManager, memberDescriptions);
});
