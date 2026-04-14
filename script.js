const form = document.getElementById("leadForm");
const message = document.getElementById("formMessage");
const year = document.getElementById("year");
const scrollBtn = document.getElementById("scrollToFeatures");

year.textContent = new Date().getFullYear();

scrollBtn?.addEventListener("click", () => {
  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const company = String(formData.get("company") || "").trim();

  if (!name || !email || !company) {
    message.textContent = "Please fill in all required fields.";
    message.style.color = "#c22026";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    message.textContent = "Please enter a valid email address.";
    message.style.color = "#c22026";
    return;
  }

  message.textContent = "Thank you. Your request has been submitted.";
  message.style.color = "#127a2f";
  form.reset();
});