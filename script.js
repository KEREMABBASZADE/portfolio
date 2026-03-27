// Smooth scroll for buttons and links with navbar offset
function scrollToSection(id) {
  const section = document.getElementById(id);
  const navbarHeight = document.querySelector("header").offsetHeight;

  // Section-un yuxarısını navbar qədər aşağıya salır
  const sectionTop = section.getBoundingClientRect().top + window.scrollY;
  const scrollPosition = sectionTop - navbarHeight - 10; // ekstra boşluq

  window.scrollTo({
    top: scrollPosition,
    behavior: "smooth",
  });
}

// Dynamic projects
const projects = [
  {
    title: "Freelancer Services Website",
    desc: "A responsive freelancer services website built with HTML and CSS, featuring a well-structured layout, navbar, footer, and main page sections",
    link: "https://karamfreelancer.netlify.app/",
  },
  {
    title: "QuizzApp",
    desc: "An interactive quiz application created with HTML and CSS, enhanced with Vanilla JavaScript for answer checking, score calculation, and dynamic question handling.",
    link: "https://karamquizapp.netlify.app/",
  },
  {
    title: "Movie App",
    desc: "A movie application built with React, styled with Bootstrap and CSS. Features a component-based architecture, responsive navbar, search functionality, and a user watchlist.",
    link: "https://karammovieapp.netlify.app/",
  },
];

const container = document.getElementById("projectContainer");

projects.forEach((project) => {
  const card = document.createElement("a");
  card.href = project.link;
  card.target = "_blank";
  card.classList.add("project-card");

  card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.desc}</p>
    `;

  container.appendChild(card);
});

// IntersectionObserver for scroll animations
const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 },
);

hiddenElements.forEach((el) => observer.observe(el));

// Navbar link smooth scroll with offset
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    const navbarHeight = document.querySelector("header").offsetHeight;
    const sectionTop =
      targetSection.getBoundingClientRect().top + window.scrollY;
    const scrollPosition = sectionTop - navbarHeight - 10;

    window.scrollTo({
      top: scrollPosition,
      behavior: "smooth",
    });
  });
});
