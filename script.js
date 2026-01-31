// Tahun otomatis
document.getElementById("year").textContent = new Date().getFullYear();

// Hamburger menu
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("open");
});

// Tabs Projects
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

// Fake submit form (biar ada feedback)
const contactForm = document.getElementById("contactForm");
const info = document.getElementById("formInfo");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !subject || !message) {
    info.textContent = "Isi dulu semuanya ya.";
    return;
  }

  info.textContent = `Sip, ${name}! Pesan lu siap dikirim (demo).`;
  contactForm.reset();
});
