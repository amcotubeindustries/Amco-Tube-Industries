"use strict";

// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const open = navigation.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(open));
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Current year
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// WhatsApp quotation form
const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {
  quoteForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!quoteForm.reportValidity()) return;

    const data = new FormData(quoteForm);

    const message = `
Hello AMCO Tube Industries,

I want to request a quotation.

Name: ${data.get("name")}
Company: ${data.get("company") || "Not provided"}
Product: ${data.get("product")}
Quantity: ${data.get("quantity") || "Not provided"}
Specification: ${data.get("specification") || "Not provided"}
Additional details: ${data.get("message") || "None"}

Please contact me regarding this requirement.
    `.trim();

    const whatsappNumber = "919324443635";

    const whatsappURL =
      "https://wa.me/" + whatsappNumber +
      "?text=" + encodeURIComponent(message);

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  });
}