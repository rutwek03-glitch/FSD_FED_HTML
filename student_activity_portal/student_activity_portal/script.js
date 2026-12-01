const registrationForm = document.querySelector("#registration-form");
const formStatus = document.querySelector("#form-status");
const eventSelect = document.querySelector("#event-choice");

// Event links preselect the corresponding event in the registration form.
document.querySelectorAll("[data-event]").forEach((link) => {
  link.addEventListener("click", () => {
    eventSelect.value = link.dataset.event;
  });
});

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!registrationForm.checkValidity()) {
    registrationForm.reportValidity();
    formStatus.textContent = "Please complete all required fields.";
    return;
  }

  const formData = new FormData(registrationForm);
  const studentName = formData.get("fullName").trim();

  // Demo only: no information is sent to a server or stored.
  formStatus.textContent =
    `Thank you, ${studentName}! Your demo registration has been received.`;
  registrationForm.reset();
});
