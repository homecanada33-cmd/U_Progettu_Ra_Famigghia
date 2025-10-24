// Gestione delle immagini
export class GalleryManager {
  constructor(popupManager, memberDescriptions) {
    this.popupManager = popupManager;
    this.memberDescriptions = memberDescriptions;
    this.images = document.querySelectorAll("#img-boys img");

    this.initializeImages();
  }

  initializeImages() {
    this.images.forEach((img) => {
      img.addEventListener("click", () => {
        const name = img.alt;
        const instaLink = this.findInstaLink(name);
        this.popupManager.openImagePopup(img.dataset.desc, instaLink);
      });
    });
  }

  findInstaLink(name) {
    const sidebarItem = Array.from(
      document.querySelectorAll(".sidebar li")
    ).find(
      (li) =>
        li.querySelector("span").textContent.toLowerCase() ===
        name.toLowerCase()
    );
    return sidebarItem ? sidebarItem.querySelector("a").href : "#";
  }
}
