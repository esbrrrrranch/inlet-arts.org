const setupMenu = (button, menu) => {
  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
  };

  button.addEventListener("click", () =>
    setOpen(!menu.classList.contains("open")),
  );
  document.addEventListener("click", (event) => {
    if (!button.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setOpen(false);
      button.focus();
    }
  });
};

setupMenu(
  document.getElementById("navToggle"),
  document.getElementById("mobileMenu"),
);
setupMenu(
  document.querySelector(".nav-dropdown-trigger"),
  document.querySelector(".nav-dropdown"),
);

const videoFacade = document.getElementById("videoFacade");
videoFacade?.addEventListener(
  "click",
  () => {
    const iframe = videoFacade.querySelector(".video-iframe");
    iframe.src = iframe.dataset.src;
    videoFacade.classList.add("playing");
  },
  { once: true },
);

const currentPage = window.location.pathname.split("/").pop() || "index.html";
for (const link of document.querySelectorAll(".nav-links a, .mobile-menu a")) {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
}
