const config = window.KAPOOR_PWA_CONFIG || {};
const dialog = document.querySelector("#registrationDialog");
const form = document.querySelector("#registrationForm");
const message = document.querySelector("#formMessage");
const submitButton = form.querySelector("button[type='submit']");
let installPrompt;

function openRegistration() {
  message.textContent = "";
  message.className = "form-message";
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

document.querySelector("#openForm").addEventListener("click", openRegistration);
document.querySelector("#openForm2").addEventListener("click", openRegistration);
document.querySelector("#closeForm").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  if (form.elements.website.value) return;

  const endpoint = config.registrationEndpoint || "";
  if (!endpoint.startsWith("https://script.google.com/")) {
    message.textContent = "Registration service is being activated. Please try again shortly.";
    message.className = "form-message error";
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Submitting…";
  message.textContent = "";

  const payload = new URLSearchParams({
    fullName: form.elements.fullName.value.trim(),
    mobile: form.elements.mobile.value.trim(),
    email: form.elements.email.value.trim(),
    city: form.elements.city.value.trim(),
    dateOfBirth: form.elements.dateOfBirth.value,
    anniversary: form.elements.anniversary.value,
    consent: form.elements.consent.checked ? "Yes" : "No",
    source: "Kapoor PWA QR"
  });

  try {
    await fetch(endpoint, { method: "POST", mode: "no-cors", body: payload });
    form.reset();
    message.textContent = "Registration successful. Welcome to Kapoor Privilege!";
    message.className = "form-message success";
    setTimeout(() => dialog.close(), 2300);
  } catch (error) {
    message.textContent = "Could not submit right now. Please check your connection and try again.";
    message.className = "form-message error";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Complete Registration";
  }
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  document.querySelector("#installApp").classList.remove("hidden");
});

document.querySelector("#installApp").addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  document.querySelector("#installApp").classList.add("hidden");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js"));
}
