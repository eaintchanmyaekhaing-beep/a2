// script.js - basic client-side validation for the booking form

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("booking-form");
  if (!form) {
    return; // Only run on booking page
  }

  const successMessage = document.getElementById("form-success");

  form.addEventListener("submit", function (event) {
    let isValid = true;
    clearErrors();

    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const date = form.date.value;
    const time = form.time.value;
    const reason = form.reason.value;
    const agree = form.agree.checked;

    // Name
    if (fullName === "") {
      showError("fullName", "Please enter your full name.");
      isValid = false;
    }

    // Email (very simple check)
    if (email === "") {
      showError("email", "Please enter your email address.");
      isValid = false;
    } else if (!email.includes("@") || !email.includes(".")) {
      showError("email", "Please enter a valid email address.");
      isValid = false;
    }

    // Phone (simple check for at least 8 digits)
    const digitsOnly = phone.replace(/\D/g, "");
    if (phone === "") {
      showError("phone", "Please enter your phone number.");
      isValid = false;
    } else if (digitsOnly.length < 8) {
      showError("phone", "Please enter a valid phone number.");
      isValid = false;
    }

    // Date
    if (date === "") {
      showError("date", "Please choose a preferred date.");
      isValid = false;
    }

    // Time
    if (time === "") {
      showError("time", "Please choose a preferred time.");
      isValid = false;
    }

    // Reason
    if (reason === "") {
      showError("reason", "Please select the main reason for your visit.");
      isValid = false;
    }

    // Agreement
    if (!agree) {
      showError("agree", "You need to confirm that your details are correct.");
      isValid = false;
    }

    if (!isValid) {
      event.preventDefault();
      if (successMessage) {
        successMessage.hidden = true;
      }
      return;
    }

    // At this level we don't actually send data anywhere,
    // so prevent the real submit and just show a success message.
    event.preventDefault();
    form.reset();
    if (successMessage) {
      successMessage.hidden = false;
    }
  });

  function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + "-error");
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = "block";
    }
  }

  function clearErrors() {
    const errorElements = document.querySelectorAll(".error-message");
    errorElements.forEach((element) => {
      element.textContent = "";
      element.style.display = "none";
    });
  }
});
