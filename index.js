const siteHeader = document.getElementById("siteHeader");
const year = document.getElementById("year");
const revealItems = document.querySelectorAll(".reveal");
const navToggle = document.getElementById("navToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const drawerClose = document.getElementById("drawerClose");
const drawerLinks = document.querySelectorAll(".mobile-drawer-nav a");

const slides = Array.from(document.querySelectorAll(".slide"));
const slideDots = document.getElementById("slideDots");

const demoForm = document.getElementById("demoForm");
const demoFormMessage = document.getElementById("demoFormMessage");

const suggestionForm = document.getElementById("suggestionForm");
const suggestionMessageStatus = document.getElementById("suggestionMessageStatus");
const demoRecipientEmail = "grabity820@gmail.com";
const demoSubmissionEndpoint = `https://formsubmit.co/ajax/${demoRecipientEmail}`;

let currentSlide = 0;
let slideTimer = null;

function closeDrawer() {
  navToggle?.classList.remove("active");
  navToggle?.setAttribute("aria-expanded", "false");
  mobileDrawer?.classList.remove("open");
  mobileDrawer?.setAttribute("aria-hidden", "true");
  if (drawerBackdrop) {
    drawerBackdrop.hidden = true;
  }
}

function openDrawer() {
  navToggle?.classList.add("active");
  navToggle?.setAttribute("aria-expanded", "true");
  mobileDrawer?.classList.add("open");
  mobileDrawer?.setAttribute("aria-hidden", "false");
  if (drawerBackdrop) {
    drawerBackdrop.hidden = false;
  }
}

if (year) {
  year.textContent = String(new Date().getFullYear());
}

window.addEventListener("scroll", () => {
  siteHeader?.classList.toggle("scrolled", window.scrollY > 8);
});

navToggle?.addEventListener("click", () => {
  const isOpen = mobileDrawer?.classList.contains("open");
  if (isOpen) {
    closeDrawer();
    return;
  }

  openDrawer();
});

drawerClose?.addEventListener("click", closeDrawer);
drawerBackdrop?.addEventListener("click", closeDrawer);
drawerLinks.forEach((link) => {
  link.addEventListener("click", closeDrawer);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1024) {
    closeDrawer();
  }
});

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));

function showSlide(index) {
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === index);
  });

  const dots = slideDots ? Array.from(slideDots.querySelectorAll(".dot")) : [];
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === index);
  });

  currentSlide = index;
}

function nextSlide() {
  if (slides.length === 0) return;
  showSlide((currentSlide + 1) % slides.length);
}

if (slideDots && slides.length > 0) {
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `dot ${index === 0 ? "active" : ""}`;
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

    dot.addEventListener("click", () => {
      showSlide(index);
      if (slideTimer) clearInterval(slideTimer);
      slideTimer = setInterval(nextSlide, 3500);
    });

    slideDots.appendChild(dot);
  });

  slideTimer = setInterval(nextSlide, 3500);
}

const reviewDots = document.getElementById("reviewDots");
const reviews = Array.from(document.querySelectorAll("#reviews .review-card"));
let currentReview = 0;
let reviewTimer = null;
let isReviewTransitioning = false;
const REVIEW_LEAVE_MS = 620;
const REVIEW_ENTER_MS = 620;

function showReview(index) {
  if (reviews.length === 0) return;
  if (isReviewTransitioning) return;
  const nextIndex = ((index % reviews.length) + reviews.length) % reviews.length;
  if (nextIndex === currentReview) return;

  isReviewTransitioning = true;
  const prev = reviews[currentReview];
  const next = reviews[nextIndex];

  prev?.classList.remove("entering");
  next?.classList.remove("entering");
  next?.classList.remove("leaving");

  prev?.classList.add("leaving");

  window.setTimeout(() => {
    prev?.classList.remove("active");
    prev?.classList.remove("leaving");

    currentReview = nextIndex;

    const dots = reviewDots ? Array.from(reviewDots.querySelectorAll(".dot")) : [];
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === nextIndex);
    });

    next?.classList.add("active");
    next?.classList.add("entering");

    window.setTimeout(() => {
      next?.classList.remove("entering");
      isReviewTransitioning = false;
    }, REVIEW_ENTER_MS);
  }, REVIEW_LEAVE_MS);
}

function nextReview() {
  if (reviews.length === 0) return;
  showReview(currentReview + 1);
}

if (reviewDots && reviews.length > 0) {
  reviews.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `dot ${index === 0 ? "active" : ""}`;
    dot.setAttribute("aria-label", `Go to review ${index + 1}`);

    dot.addEventListener("click", () => {
      showReview(index);
      if (reviewTimer) clearInterval(reviewTimer);
      reviewTimer = setInterval(nextReview, 4200);
    });

    reviewDots.appendChild(dot);
  });

  reviewTimer = setInterval(nextReview, 4200);
}

demoForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(demoForm);
  const name = String(formData.get("customerName") || "").trim();
  const company = String(formData.get("companyName") || "").trim();
  const website = String(formData.get("website") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const contact = String(formData.get("contactNumber") || "").trim();
  const address = String(formData.get("address") || "").trim();
  const leadSources = Array.from(demoForm.querySelector("#leadSources")?.selectedOptions || []).map((item) => item.value);

  if (!name || !contact || leadSources.length === 0) {
    demoFormMessage.textContent = "Please fill Name, Contact Number, and How you get leads.";
    demoFormMessage.style.color = "#c22026";
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email)) {
    demoFormMessage.textContent = "Please enter a valid email ID.";
    demoFormMessage.style.color = "#c22026";
    return;
  }

  demoFormMessage.textContent = "Submitting...";
  demoFormMessage.style.color = "#b7cbe5";

  const payload = new FormData();
  payload.append("Customer Name", name);
  payload.append("Contact Number", contact);
  payload.append("How You Get Leads", leadSources.join(", "));
  payload.append("Company Name", company || "Not provided");
  payload.append("Website", website || "Not provided");
  payload.append("Email ID", email || "Not provided");
  payload.append("Address", address || "Not provided");
  payload.append("_subject", `New demo booking from ${name}`);
  payload.append("_captcha", "false");
  payload.append("_template", "table");

  try {
    const response = await fetch(demoSubmissionEndpoint, {
      method: "POST",
      body: payload,
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new Error("Submission failed");
    }

    demoFormMessage.textContent = "Thank you for booking demo. Our team will contact you soon.";
    demoFormMessage.style.color = "#0f6d62";
    demoForm.reset();
  } catch (error) {
    demoFormMessage.textContent = "Form submit failed. Please try again.";
    demoFormMessage.style.color = "#c22026";
  }
});

suggestionForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(suggestionForm);
  const name = String(formData.get("suggestionName") || "").trim();
  const email = String(formData.get("suggestionEmail") || "").trim();
  const message = String(formData.get("suggestionMessage") || "").trim();

  if (!name || !message) {
    suggestionMessageStatus.textContent = "Please fill Name and Message.";
    suggestionMessageStatus.style.color = "#c22026";
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email)) {
    suggestionMessageStatus.textContent = "Please enter a valid email ID.";
    suggestionMessageStatus.style.color = "#c22026";
    return;
  }

  suggestionMessageStatus.textContent = "Submitting...";
  suggestionMessageStatus.style.color = "#b7cbe5";

  const payload = new FormData();
  payload.append("Suggestion Name", name);
  payload.append("Suggestion Email", email || "Not provided");
  payload.append("Suggestion Message", message);
  payload.append("_subject", `New suggestion from ${name}`);
  payload.append("_captcha", "false");
  payload.append("_template", "table");

  try {
    const response = await fetch(demoSubmissionEndpoint, {
      method: "POST",
      body: payload,
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new Error("Submission failed");
    }

    suggestionMessageStatus.textContent = "Thank you for your suggestion. Our team will review it soon.";
    suggestionMessageStatus.style.color = "#0f6d62";
    suggestionForm.reset();
  } catch (error) {
    suggestionMessageStatus.textContent = "Suggestion submit failed. Please try again.";
    suggestionMessageStatus.style.color = "#c22026";
  }
});
