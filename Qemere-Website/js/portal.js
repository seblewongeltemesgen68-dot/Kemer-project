// Replace these with your own contact details when ready
const COORDINATOR_INFO = {
  telegramHandle: "@YOUR_TELEGRAM_USERNAME",
  telegramUrl: "https://t.me/YOUR_TELEGRAM_USERNAME",
  email: "your-email@example.com"
};

const searchInput = document.getElementById("portal-search");
const courseCards = Array.from(document.querySelectorAll(".course-card"));
const selectButtons = document.querySelectorAll(".select-course-btn");
const courseSelect = document.getElementById("selected-course");
const intakeForm = document.getElementById("portal-intake-form");
const contactBox = document.getElementById("coordinator-contact-box");
const tgLink = document.getElementById("coordinator-telegram-link");
const emailLink = document.getElementById("coordinator-email-link");

// Filter cards by typing in the search bar
searchInput.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  courseCards.forEach((card) => {
    const matches = card.textContent.toLowerCase().includes(query);
    card.style.display = matches ? "" : "none";
  });
});

// Clicking "Request Placement" on a card selects that course and scrolls to the form
selectButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".course-card");
    const courseName = card?.dataset.course;
    if (courseName) {
      for (const option of courseSelect.options) {
        if (option.value === courseName) {
          courseSelect.value = courseName;
          break;
        }
      }
    }
    contactBox.hidden = true;
    document.getElementById("placement-form-section").scrollIntoView({ behavior: "smooth" });
  });
});

// Reveal Telegram and Email after form submission
intakeForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const chosenCourse = courseSelect.value;
  const fullName = document.getElementById("full-name").value.trim();
  const userContact = document.getElementById("user-contact").value.trim();
  const notes = document.getElementById("notes").value.trim();

  const message = encodeURIComponent(
    `Hello Qemere Academies! Placement request for: ${chosenCourse}\nName: ${fullName}\nContact: ${userContact}${notes ? `\nNotes: ${notes}` : ""}`
  );

  tgLink.textContent = COORDINATOR_INFO.telegramHandle;
  tgLink.href = `${COORDINATOR_INFO.telegramUrl}?text=${message}`;

  emailLink.textContent = COORDINATOR_INFO.email;
  emailLink.href = `mailto:${COORDINATOR_INFO.email}?subject=${encodeURIComponent("Placement Request: " + chosenCourse)}&body=${message}`;

  contactBox.hidden = false;
});