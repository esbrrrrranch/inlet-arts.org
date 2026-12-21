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
    iframe.removeAttribute("tabindex");
    iframe.src = iframe.dataset.src;
    videoFacade.querySelector("button").hidden = true;
    iframe.focus();
    videoFacade.classList.add("playing");
  },
  { once: true },
);

const currentPath = window.location.pathname.replace(/\/index\.html$/, "/");
for (const link of document.querySelectorAll(".nav-links a, .mobile-menu a")) {
  if (link.pathname === currentPath) {
    link.setAttribute("aria-current", "page");
  }
}

const contact = document.querySelector(".contact-form");
contact?.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(contact);
  const body =
    fields.get("message") +
    "\n\n" +
    fields.get("name") +
    "\n" +
    fields.get("email");
  window.location.href = contact.action + "?body=" + encodeURIComponent(body);
});

const viewer = document.querySelector(".viewer");
if (viewer) {
  const links = [...document.querySelectorAll(".gallery-grid a")];
  const [previous, next] = viewer.querySelectorAll(".viewer-controls button");
  let current = 0;

  const showPhoto = (index) => {
    current = (index + links.length) % links.length;
    const link = links[current];
    const image = link.querySelector("img").cloneNode();
    image.loading = "eager";
    viewer.querySelector(".viewer-photo").replaceChildren(image);
    const credit = link.nextElementSibling?.textContent;
    viewer.querySelector("p").textContent = [
      `${current + 1} / ${links.length}`,
      image.alt,
      credit,
    ]
      .filter(Boolean)
      .join(" · ");
  };

  links.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      showPhoto(index);
      viewer.showModal();
    });
  });
  previous.addEventListener("click", () => showPhoto(current - 1));
  next.addEventListener("click", () => showPhoto(current + 1));
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showPhoto(current - 1);
    if (event.key === "ArrowRight") showPhoto(current + 1);
  });
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
}

const animateTide = (canvas) => {
  const context = canvas.getContext("2d");
  if (!context) return;

  const colors = Array.from(
    canvas.parentElement.querySelectorAll("path"),
    (path) => getComputedStyle(path).stroke,
  );
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const ripples = [];
  let visible = false;
  let frame;
  let width;
  let height;

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.scale(scale, scale);
    context.lineWidth = 1.2;
  };

  const disturb = (event) => {
    if (event.pointerType !== "mouse" || reduced.matches) return;
    const time = performance.now();
    const last = ripples.at(-1);
    if (last && time - last.time < 350) return;
    ripples.push({ time, x: event.offsetX });
  };

  const draw = (time) => {
    while (ripples.length && time - ripples[0].time >= 3200) ripples.shift();
    context.clearRect(0, 0, width, height);
    for (let line = 0; line < colors.length; line++) {
      context.beginPath();
      context.strokeStyle = colors[line];
      const top = 14 + line * 10;
      const bottom = 61 + line * 4.75;
      for (let x = 0; x <= width + 4; x += 4) {
        const phase =
          2 * Math.PI * (x / width + time / 34000 - (line - 2) * 0.012);
        let y =
          ((top + ((bottom - top) * (1 - Math.cos(phase))) / 2) * height) / 100;
        for (const ripple of ripples) {
          // Two crests travel away from the pointer and fade into the tide.
          const age = (time - ripple.time) / 1000 - line * 0.035;
          if (age <= 0) continue;
          const distance = Math.abs(x - ripple.x) - age * 195;
          if (Math.abs(distance) > 180) continue;
          const envelope = Math.exp(-((distance / 68) ** 2) - age * 1.2);
          y += 8 * Math.sin(distance / 23) * envelope * Math.min(1, age * 6);
        }
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();
    }
    frame = requestAnimationFrame(draw);
  };

  const update = () => {
    cancelAnimationFrame(frame);
    const moving = visible && !reduced.matches;
    canvas.classList.toggle("is-moving", moving);
    if (moving) {
      resize();
      frame = requestAnimationFrame(draw);
    } else {
      ripples.length = 0;
      context.clearRect(0, 0, width, height);
    }
  };

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(canvas);
  reduced.addEventListener("change", update);
  canvas.addEventListener("pointermove", disturb);
};

const tide = document.querySelector(".tide");
if (tide) animateTide(tide);
