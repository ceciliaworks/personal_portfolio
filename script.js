const projects = [
  {
    name: "Age Calculator",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Simple app that calculates exact age from date input.",
    fullDescription:
      "This project focuses on date logic and user-friendly validation to calculate years, months, and days accurately.",
    tech: ["Python"],
    languages: "Python",
    github: "https://github.com/ceciliazhou80-lgtm/age-calculator.git",
    live: "https://ceciliaworks.github.io/age-calculator/"
  },
  {
    name: "Student Register",
    image: "./assets/images/student-register.png",
    shortDescription: "Student registration interface with form handling.",
    fullDescription:
      "A practical data-entry style project focused on registration workflows and structured form validation.",
    tech: ["Python"],
    languages: "Python",
    github: "https://github.com/ceciliazhou80-lgtm/studentregister.git",
    live: "https://ceciliaworks.github.io/studentregister/"
  },
  {
    name: "Pop-up Greeting Message",
    image: "./assets/images/popup-greeting-message.png",
    shortDescription: "Interactive pop-up greeting behavior with dynamic UI.",
    fullDescription:
      "Demonstrates DOM manipulation, event handling, and polished popup interactions for onboarding messages.",
    tech: ["Python"],
    languages: "Python",
    github: "https://github.com/ceciliazhou80-lgtm/pop_up_greeting_message.git",
    live: "https://ceciliaworks.github.io/pop_up_greeting_message/"
  },
  {
    name: "Scientific Calculator",
    image: "./assets/images/scientific-calculator.png",
    shortDescription: "Advanced calculator interface with scientific operations.",
    fullDescription:
      "Includes expression parsing and multiple mathematical operations while preserving clean UI interaction patterns.",
    tech: ["Python"],
    languages: "Python",
    github: "https://github.com/ceciliazhou80-lgtm/scientific-calculator.git",
    live: "https://ceciliaworks.github.io/scientific-calculator/"
  },
  {
    name: "First Website",
    image: "./assets/images/first-website.png",
    shortDescription: "A foundational website project showcasing layout basics.",
    fullDescription:
      "This early project demonstrates core web structure, consistent styling, and simple page composition principles.",
    tech: ["HTML", "CSS"],
    languages: "HTML, CSS",
    github: "https://github.com/ceciliazhou80-lgtm/firstwebsite.git",
    live: "https://ceciliaworks.github.io/firstwebsite/"
  },
  {
    name: "Weather App",
    image: "./assets/images/weather-app.png",
    shortDescription: "Weather lookup interface with live API driven data.",
    fullDescription:
      "Queries weather endpoints and displays current conditions in a clean, readable layout optimized for quick checks.",
    tech: ["HTML", "CSS", "JavaScript", "API"],
    languages: "HTML, CSS, JavaScript",
    github: "https://github.com/ceciliazhou80-lgtm/weather-App.git",
    live: "https://ceciliaworks.github.io/weather-App/"
  },
  {
    name: "Elixir Luxury Perfume Website",
    image: "./assets/images/elixir-luxury-perfume.png",
    shortDescription: "Brand-focused product website with clean visual hierarchy.",
    fullDescription:
      "A product showcase experience highlighting layout balance, branding consistency, and user navigation flow.",
    tech: ["HTML", "CSS", "JavaScript"],
    languages: "HTML, CSS, JavaScript",
    github: "https://github.com/ceciliazhou80-lgtm/ElixirLuxuryPerfumewebisite.git",
    live: "https://ceciliaworks.github.io/ElixirLuxuryPerfumewebisite/"
  },
  {
    name: "Rolex Watches Website",
    image: "./assets/images/rolex-watches.png",
    shortDescription: "Luxury watch showcase website with product-driven layout.",
    fullDescription:
      "This project emphasizes section spacing, premium presentation style, and responsive card structure.",
    tech: ["HTML", "CSS", "JavaScript"],
    languages: "HTML, CSS, JavaScript",
    github: "https://github.com/ceciliazhou80-lgtm/Rolex-watches-Website.git",
    live: "https://ceciliaworks.github.io/Rolex-watches-Website/"
  }
];

const projectsGrid = document.getElementById("projects-grid");
const projectsMoreModal = document.getElementById("projects-more-modal");
const projectModal = document.getElementById("project-modal");
const projectModalContent = document.getElementById("project-modal-content");
const aboutModal = document.getElementById("about-modal");
const imageModal = document.getElementById("image-modal");
const imageModalPreview = document.getElementById("image-modal-preview");
const aboutReadMore = document.getElementById("about-read-more");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("nav-links");
const navLinkItems = Array.from(document.querySelectorAll(".nav-links a"));
const testimonialSlider = document.getElementById("testimonials-slider");
const testimonialPrev = document.getElementById("testimonial-prev");
const testimonialNext = document.getElementById("testimonial-next");
const contactIntroCard = document.getElementById("contact-intro-card");
const contactSocialCard = document.getElementById("contact-social-card");
const contactInputs = Array.from(document.querySelectorAll(".contact-form-redesign input, .contact-form-redesign textarea"));
const themeToggle = document.getElementById("theme-toggle");
const heroTyping = document.getElementById("hero-typing");
const aboutTyping = document.getElementById("about-typing");
const themes = [
  "theme-light-blue",
  "theme-dark-blue",
  "theme-orange",
  "theme-green",
  "theme-light-purple",
  "theme-dark-white",
  "theme-white"
];

function renderProjects() {
  const previewProjects = projects;

  projectsGrid.innerHTML = previewProjects
    .map(
      (project) => `
        <article class="card project-card reveal">
          <img class="clickable-image" src="${project.image}" alt="${project.name} preview" />
          <div class="project-body">
            <h3>${project.name}</h3>
            <p>${project.shortDescription}</p>
            <div class="tags">
              ${project.tech.map((item) => `<span class="tag">${item}</span>`).join("")}
            </div>
            <p><strong>Languages:</strong> ${project.languages}</p>
            <div class="project-actions">
              <button class="btn btn-secondary" data-project-read="${projects.findIndex((item) => item.name === project.name)}">Read More</button>
            </div>
          </div>
        </article>
      `
    )
    .join("") +
    `
      <article class="card view-more-card reveal">
        <div class="project-body">
          <div class="project-actions">
            <button class="btn btn-secondary" id="projects-view-more">View More</button>
          </div>
        </div>
      </article>
    `;

  initProjectCardMotion();
  observeRevealElements();
}

function initProjectCardMotion() {
  const cards = document.querySelectorAll(".project-card");
  cards.forEach((card, index) => {
    const image = card.querySelector("img");
    if (image) {
      image.style.animationDelay = `${(index % 6) * 0.35}s`;
    }

    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 6;
      const rotateX = -((y / rect.height) - 0.5) * 6;
      card.style.transform = `translateY(-10px) scale(1.015) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function openModal(modalEl) {
  modalEl.classList.add("open");
  modalEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(modalEl) {
  modalEl.classList.remove("open");
  modalEl.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function openProjectModal(projectIndex) {
  const project = projects[projectIndex];
  const enableLivePreview = ["Weather App", "Elixir Luxury Perfume Website"].includes(project.name);
  projectModalContent.innerHTML = `
    <button class="modal-close" data-close="project-modal" aria-label="Close modal">×</button>
    <h3>${project.name}</h3>
    <img class="project-modal-image" src="${project.image}" alt="${project.name} screenshot" />
    <p>${project.fullDescription}</p>
    <p class="project-meta"><strong>Tech stack:</strong> ${project.tech.join(", ")}</p>
    <p class="project-meta"><strong>Languages:</strong> ${project.languages}</p>
    <div class="project-modal-actions">
      <a class="btn btn-primary" href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
      ${enableLivePreview ? `<a class="btn btn-secondary" href="${project.live}" target="_blank" rel="noopener noreferrer">Live Preview</a>` : ""}
      <button class="btn btn-secondary" data-close="project-modal">Close</button>
    </div>
  `;
  openModal(projectModal);
}

document.addEventListener("click", (event) => {
  const readBtn = event.target.closest("[data-project-read]");
  const closeBtn = event.target.closest("[data-close]");
  const viewMoreBtn = event.target.closest("#projects-view-more");
  const timelineToggle = event.target.closest(".timeline-toggle");

  if (readBtn) {
    openProjectModal(Number(readBtn.dataset.projectRead));
  }

  if (viewMoreBtn) {
    if (projectsMoreModal) openModal(projectsMoreModal);
  }

  if (timelineToggle) {
    const timelineItem = timelineToggle.closest(".timeline-item");
    const details = timelineItem ? timelineItem.querySelector(".timeline-details") : null;
    if (details) {
      const isHidden = details.hasAttribute("hidden");
      if (isHidden) {
        details.removeAttribute("hidden");
        timelineToggle.textContent = "Hide Details";
      } else {
        details.setAttribute("hidden", "");
        timelineToggle.textContent = "View Details";
      }
    }
  }

  if (closeBtn) {
    closeModal(document.getElementById(closeBtn.dataset.close));
  }

  if (event.target === projectModal) {
    closeModal(projectModal);
  }

  if (event.target === aboutModal) {
    closeModal(aboutModal);
  }

  if (event.target === imageModal) {
    closeModal(imageModal);
  }

  if (event.target === projectsMoreModal) {
    closeModal(projectsMoreModal);
  }
});

aboutReadMore.addEventListener("click", () => openModal(aboutModal));

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinkItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.15 }
);

function observeRevealElements() {
  document.querySelectorAll(".reveal").forEach((item) => sectionObserver.observe(item));
}

function activateNavOnScroll() {
  const sectionIds = ["home", "about", "projects", "skills", "experience", "contact"];
  let current = "home";

  sectionIds.forEach((id) => {
    const section = document.getElementById(id);
    if (!section) return;
    const offset = window.scrollY + 140;
    if (offset >= section.offsetTop) {
      current = id;
    }
  });

  navLinkItems.forEach((link) => {
    const match = link.getAttribute("href") === `#${current}`;
    link.classList.toggle("active", match);
  });
}

function animateSkillBars() {
  document.querySelectorAll(".skill-track span").forEach((bar) => {
    const level = bar.dataset.level || 0;
    bar.style.setProperty("--level", `${level}%`);
  });
}

document.addEventListener("click", (event) => {
  const image = event.target.closest(".clickable-image");
  if (!image) return;
  imageModalPreview.src = image.src;
  imageModalPreview.alt = image.alt || "Image preview";
  openModal(imageModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  [aboutModal, projectModal, imageModal].forEach((modal) => {
    if (modal.classList.contains("open")) closeModal(modal);
  });
});

if (testimonialSlider && testimonialPrev && testimonialNext) {
  const slideBy = () => Math.max(280, Math.floor(testimonialSlider.clientWidth * 0.8));
  let autoSlideTimer = null;
  let autoDirection = 1;

  function stepAutoSlide() {
    if (!testimonialSlider) return;
    const maxScrollLeft = testimonialSlider.scrollWidth - testimonialSlider.clientWidth;
    if (testimonialSlider.scrollLeft >= maxScrollLeft - 4) autoDirection = -1;
    if (testimonialSlider.scrollLeft <= 4) autoDirection = 1;
    testimonialSlider.scrollBy({ left: autoDirection * 150, behavior: "smooth" });
  }

  function startAutoSlide() {
    if (autoSlideTimer) return;
    autoSlideTimer = setInterval(stepAutoSlide, 3200);
  }

  function stopAutoSlide() {
    if (!autoSlideTimer) return;
    clearInterval(autoSlideTimer);
    autoSlideTimer = null;
  }

  testimonialPrev.addEventListener("click", () => {
    testimonialSlider.scrollBy({ left: -slideBy(), behavior: "smooth" });
  });

  testimonialNext.addEventListener("click", () => {
    testimonialSlider.scrollBy({ left: slideBy(), behavior: "smooth" });
  });

  testimonialSlider.addEventListener("mouseenter", startAutoSlide);
  testimonialSlider.addEventListener("mouseleave", stopAutoSlide);
  testimonialSlider.addEventListener("touchstart", startAutoSlide, { passive: true });
  testimonialSlider.addEventListener("touchend", stopAutoSlide, { passive: true });
}

if (contactIntroCard && contactInputs.length) {
  let typingTimeout = null;

  function activateTypingEffect() {
    contactIntroCard.classList.add("typing-active");
    if (contactSocialCard) contactSocialCard.classList.add("typing-active");
    if (typingTimeout) clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
      contactIntroCard.classList.remove("typing-active");
      if (contactSocialCard) contactSocialCard.classList.remove("typing-active");
    }, 700);
  }

  contactInputs.forEach((input) => {
    input.addEventListener("input", activateTypingEffect);
    input.addEventListener("focus", activateTypingEffect);
  });
}

renderProjects();
observeRevealElements();

window.addEventListener("scroll", activateNavOnScroll);
window.addEventListener("load", () => {
  const savedTheme = localStorage.getItem("portfolio-theme") || "theme-dark-blue";
  document.body.classList.remove(...themes);
  document.body.classList.add(savedTheme);

  activateNavOnScroll();
  animateSkillBars();
  document.getElementById("year").textContent = new Date().getFullYear();
});

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = themes.find((theme) => document.body.classList.contains(theme)) || "theme-dark-blue";
    const currentIndex = themes.indexOf(current);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    document.body.classList.remove(...themes);
    document.body.classList.add(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });
}

if (heroTyping) {
  const typingText = "Software Developer · C.Z.";
  let index = 0;
  let deleting = false;

  const tick = () => {
    if (!deleting) {
      index += 1;
      heroTyping.textContent = typingText.slice(0, index);
      if (index >= typingText.length) {
        deleting = true;
        setTimeout(tick, 900);
        return;
      }
      setTimeout(tick, 90);
    } else {
      index -= 1;
      heroTyping.textContent = typingText.slice(0, Math.max(index, 0));
      if (index <= 0) {
        deleting = false;
      }
      setTimeout(tick, 55);
    }
  };

  tick();
}

if (aboutTyping) {
  const aboutText = "Full-stack Developer in training";
  let aboutIndex = 0;
  let aboutDeleting = false;

  const aboutTick = () => {
    if (!aboutDeleting) {
      aboutIndex += 1;
      aboutTyping.textContent = aboutText.slice(0, aboutIndex);
      if (aboutIndex >= aboutText.length) {
        aboutDeleting = true;
        setTimeout(aboutTick, 900);
        return;
      }
      setTimeout(aboutTick, 85);
    } else {
      aboutIndex -= 1;
      aboutTyping.textContent = aboutText.slice(0, Math.max(aboutIndex, 0));
      if (aboutIndex <= 0) {
        aboutDeleting = false;
      }
      setTimeout(aboutTick, 55);
    }
  };

  aboutTick();
}





