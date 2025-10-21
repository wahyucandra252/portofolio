// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      const navbarCollapse = document.querySelector(".navbar-collapse");
      if (navbarCollapse.classList.contains("show")) {
        navbarCollapse.classList.remove("show");
      }
    }
  });
});

// Navbar scroll effect
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.pageYOffset > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Reveal animations
function reveal() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", reveal);
reveal();

// Animate skills on scroll
let skillsAnimated = false;
function animateSkills() {
  const skillsSection = document.getElementById("keahlian");
  const skillsSectionTop = skillsSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (skillsSectionTop < windowHeight - 150 && !skillsAnimated) {
    skillsAnimated = true;
    const progressBars = document.querySelectorAll(".skill-progress-bar");
    progressBars.forEach((bar, index) => {
      setTimeout(() => {
        const width = bar.getAttribute("data-width");
        bar.style.width = width + "%";
      }, index * 200);
    });
  }
}

window.addEventListener("scroll", animateSkills);

// Scroll to top button
const scrollTopBtn = document.getElementById("scrollTop");
window.addEventListener("scroll", function () {
  if (window.pageYOffset > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Active nav link on scroll
window.addEventListener("scroll", function () {
  let current = "";
  const sections = document.querySelectorAll("section");
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

// Parallax effect on hero
window.addEventListener("scroll", function () {
  const shapes = document.querySelectorAll(".shape");
  const scrolled = window.pageYOffset;
  shapes.forEach((shape, index) => {
    const speed = (index + 1) * 0.3;
    shape.style.transform = `translate(${scrolled * speed}px, ${
      scrolled * speed
    }px)`;
  });
});
