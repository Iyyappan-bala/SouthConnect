"use strict";

const form = document.querySelector("#contact-form");
const previewButton = document.querySelector("#preview-button");
const previewSection = document.querySelector("#preview-section");
const previewList = document.querySelector("#preview-list");
const statusMessage = document.querySelector("#status-message");

const fields = [
  ["name", "Enter your name."],
  ["email", "Enter a valid email address."],
  ["phone", "Enter exactly 10 digits for your phone number."],
  ["message", "Enter a message."],
  ["inquiryType", "Select an inquiry type."]
];

function announce(message, type = "info") {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`;
  statusMessage.hidden = false;
}

function contactMethod() {
  return form.querySelector('input[name="contactMethod"]:checked');
}

function validateForm() {
  let firstInvalid = null;
  fields.forEach(([id, message]) => {
    const field = document.querySelector(`#${id}`);
    const valid = field.checkValidity() && field.value.trim() !== "";
    field.setAttribute("aria-invalid", String(!valid));
    field.closest(".field")?.classList.toggle("is-invalid", !valid);
    field.closest(".field")?.classList.toggle("is-valid", valid);
    if (!valid && !firstInvalid) firstInvalid = field;
    if (!valid) field.setCustomValidity(message);
    else field.setCustomValidity("");
  });

  const choiceGroup = form.querySelector(".choice-group");
  const selected = contactMethod();
  choiceGroup.setAttribute("aria-invalid", String(!selected));
  if (!selected && !firstInvalid) firstInvalid = choiceGroup.querySelector("input");

  if (firstInvalid) {
    firstInvalid.focus();
    announce("Please review the highlighted fields.", "error");
    return false;
  }
  statusMessage.hidden = true;
  return true;
}

function values() {
  return new URLSearchParams(new FormData(form));
}

function renderPreview(params) {
  const items = [
    ["Name", params.get("name")],
    ["Email", params.get("email")],
    ["Phone Number", params.get("phone")],
    ["Message", params.get("message")],
    ["Preferred Contact Method", params.get("contactMethod")],
    ["Inquiry Type", params.get("inquiryType")]
  ];
  previewList.replaceChildren();
  items.forEach(([label, value]) => {
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value || "Not provided";
    previewList.append(term, description);
  });
  previewSection.hidden = false;
  previewSection.focus();
}

previewButton.addEventListener("click", () => {
  if (!validateForm()) return;
  const query = values();
  query.set("preview", "1");
  window.location.assign(`/?${query.toString()}`);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!validateForm()) return;
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  announce("Sending your message...", "info");
  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: values().toString()
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "The server rejected the submission.");
    announce(result.message, "success");
    form.reset();
    previewSection.hidden = true;
  } catch (error) {
    announce(error.message || "Submission failed. Check the local server.", "error");
  } finally {
    submitButton.disabled = false;
  }
});

form.addEventListener("input", (event) => {
  const field = event.target;
  if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return;
  field.setCustomValidity("");
  const valid = field.checkValidity() && field.value.trim() !== "";
  field.setAttribute("aria-invalid", String(!valid));
  field.closest(".field")?.classList.toggle("is-invalid", !valid);
  field.closest(".field")?.classList.toggle("is-valid", valid);
});

form.addEventListener("change", (event) => {
  if (event.target.name === "contactMethod") {
    form.querySelector(".choice-group").setAttribute("aria-invalid", "false");
  }
});

const params = new URLSearchParams(window.location.search);
if (params.get("preview") === "1") {
  renderPreview(params);
  history.replaceState({}, document.title, window.location.pathname);
}
