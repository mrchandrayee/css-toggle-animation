const toggleButton = document.getElementById("toggleButton");
const toggleLabel = document.getElementById("toggleLabel");
const optionsMenu = document.getElementById("optionsMenu");
const selectionMessage = document.getElementById("selectionMessage");

function setMenuOpen(isOpen) {
  optionsMenu.classList.toggle("is-open", isOpen);
  toggleButton.setAttribute("aria-expanded", String(isOpen));
  toggleLabel.textContent = isOpen ? "CLOSE OPTIONS" : "OPEN OPTIONS";
}

toggleButton.addEventListener("click", () => {
  const isOpen = toggleButton.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

document.querySelectorAll(".fold-list a").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    selectionMessage.textContent = `${link.dataset.option} selected`;
    setMenuOpen(false);
  });
});

// Start expanded to match the open-menu demonstration in the recording.
setMenuOpen(true);
