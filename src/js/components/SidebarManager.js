// Gestione della sidebar
export class SidebarManager {
  constructor(popupManager, memberDescriptions) {
    this.popupManager = popupManager;
    this.memberDescriptions = memberDescriptions;
    this.sidebarItems = document.querySelectorAll(".sidebar li");

    this.initializeSidebarItems();
  }

  initializeSidebarItems() {
    this.sidebarItems.forEach((li) => {
      li.addEventListener("click", (e) => {
        if (!e.target.closest("a")) {
          const name = li.querySelector("span").textContent;
          const instaLink = li.querySelector("a").href;
          const description = this.memberDescriptions[name];
          this.popupManager.openSidebarPopup(
            li.dataset.desc,
            instaLink,
            description
          );
        }
      });
    });
  }
}
