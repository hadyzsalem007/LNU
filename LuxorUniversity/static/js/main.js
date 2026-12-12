
document.addEventListener("DOMContentLoaded", () => { 
  // Mobile Navigation
  const menuToggle = document.getElementById("menuToggle");
  const mainNavigation = document.getElementById("mainNavigation");
  const dropdownLink = document.querySelector(".dropdown-link");
  const dropdown = document.querySelector(".nav-dropdown");

  if (menuToggle && mainNavigation) {
    function closeMenu() {
      menuToggle.classList.remove("active");
      mainNavigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "فتح القائمة");

      if (dropdown) dropdown.classList.remove("open");
      if (dropdownLink) dropdownLink.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNavigation.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "إغلاق القائمة" : "فتح القائمة"
      );
    });

    if (dropdownLink && dropdown) {
      dropdownLink.addEventListener("click", event => {
        if (window.innerWidth <= 760) {
          event.preventDefault();

          const isOpen = dropdown.classList.toggle("open");
          dropdownLink.setAttribute("aria-expanded", String(isOpen));
        }
      });
    }

    mainNavigation.querySelectorAll("a").forEach(link => {
      if (link === dropdownLink) return;

      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  // Faculty videos
  const video = document.getElementById("facultyVideo");
  const options = document.querySelectorAll(".faculty-option");

  const title = document.getElementById("facultyTitle");
  const english = document.getElementById("facultyEnglish");
  const description = document.getElementById("facultyDescription");
  const number = document.getElementById("facultyNumber");

  if (video && options.length) {
    let currentIndex = -1;
    let changeTimer;

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.controls = false;

    function playVideo() {
      video.muted = true;
      video.play().catch(() => {});
    }

    function selectFaculty(button, index) {
      if (index === currentIndex) return;

      currentIndex = index;

      options.forEach(option => {
        const active = option === button;
        option.classList.toggle("active", active);
        option.setAttribute("aria-pressed", String(active));
      });

      if (title) title.textContent = button.dataset.title || "";
      if (english) english.textContent = button.dataset.english || "";
      if (description) description.textContent = button.dataset.description || "";
      if (number) number.textContent = String(index + 1).padStart(2, "0");

      clearTimeout(changeTimer);

      const fileName = button.dataset.video;
      if (!fileName) return;

      video.classList.add("changing");
      video.pause();

      changeTimer = setTimeout(() => {
        video.src = `/static/videos/${fileName}`;
        video.load();

        video.addEventListener("canplay", function onReady() {
          video.removeEventListener("canplay", onReady);
          playVideo();
          video.classList.remove("changing");
        });

        video.addEventListener("error", () => {
          video.classList.remove("changing");
          console.error("تعذر تحميل فيديو الكلية:", fileName);
        }, { once: true });
      }, 250);
    }

    options.forEach((button, index) => {
      button.addEventListener("click", () => selectFaculty(button, index));
    });

    video.addEventListener("volumechange", () => {
      if (!video.muted) video.muted = true;
    });

    const activeOption =
      document.querySelector(".faculty-option.active") || options[0];

    selectFaculty(activeOption, Array.from(options).indexOf(activeOption));
  }

  // Scroll animations
  const animatedElements = document.querySelectorAll(
    ".about-section, .cinematic-section, .news-section, .admission-section, .news-item, .about-fact"
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    animatedElements.forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  } else {
    animatedElements.forEach(element => {
      element.classList.add("is-visible");
    });
  }

  // Back to top
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("visible", window.scrollY > 450);
    }, { passive: true });

    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
});
