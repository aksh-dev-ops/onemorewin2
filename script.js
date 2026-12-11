// Mobile navigation toggle
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

// Lead forms: simple client-side validation and confirmation message.
// Connect these to your own backend or form service to receive submissions.
document.querySelectorAll(".lead-form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const success = form.querySelector(".form-success");
    if (success) success.style.display = "block";
    form.reset();
  });
});

// Current year in footer
document.querySelectorAll(".year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
