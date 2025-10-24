// Gestione dei popup
export class PopupManager {
  constructor() {
    this.popupSidebar = document.getElementById("popup-sidebar");
    this.popupImage = document.getElementById("popup-image");
    this.popupTextSidebar = document.getElementById("popup-text-sidebar");
    this.popupTextImage = document.getElementById("popup-text-image");
    this.popupDescription = document.getElementById("popup-description");
    this.popupInstaLinkSidebar = document.getElementById(
      "popup-insta-link-sidebar"
    );
    this.popupInstaLinkImage = document.getElementById(
      "popup-insta-link-image"
    );
    this.closeButtons = document.querySelectorAll(".close-popup");

    this.initializeCloseButtons();
  }

  initializeCloseButtons() {
    this.closeButtons.forEach((button) => {
      button.addEventListener("click", () => this.closeAllPopups());
    });
  }

  closeAllPopups() {
    this.popupSidebar.classList.add("hidden");
    this.popupImage.classList.add("hidden");
  }

  openSidebarPopup(desc, instaLink, description) {
    this.popupTextSidebar.textContent = desc;
    this.popupInstaLinkSidebar.href = instaLink;
    this.popupDescription.textContent = description;
    this.popupSidebar.classList.remove("hidden");
  }

  openImagePopup(desc, instaLink) {
    this.popupTextImage.textContent = desc;
    this.popupInstaLinkImage.href = instaLink;
    this.popupImage.classList.remove("hidden");
  }
}
