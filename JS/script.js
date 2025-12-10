let cartCount = 0;
const cartCountSpan = document.getElementById("cart-count");

const addButtons = document.querySelectorAll(".add-to-cart");

document.addEventListener("DOMContentLoaded", () => {
  const perfumes = document.querySelectorAll('.perfume-card');
});

addButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    cartCount++;
    if (cartCountSpan) cartCountSpan.textContent = cartCount;

    const name = btn.dataset.name || "Item";
    alert(name + " added to cart 🛒");
  });
});

const emailInput = document.getElementById("newsletter-email");
const subscribeBtn = document.getElementById("subscribe-btn");

if (emailInput && subscribeBtn) {
  subscribeBtn.addEventListener("click", () => {
    const email = emailInput.value.trim();

    if (!email || !email.includes("@")) {
      alert("Please enter a valid email.");
      return;
    }

    alert("Thanks for subscribing, " + email + " 💌");
    emailInput.value = "";
  });
}

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    productCards.forEach((card) => {
      const type = card.dataset.type;

      if (filter === "all" || filter === type) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

const contactName = document.getElementById("contact-name");
const contactEmail = document.getElementById("contact-email");
const contactMessage = document.getElementById("contact-message");
const contactSubmit = document.getElementById("contact-submit");

if (contactSubmit) {
  contactSubmit.addEventListener("click", () => {
    if (!contactName.value || !contactEmail.value || !contactMessage.value) {
      alert("Please fill in all fields 🙂");
      return;
    }

    alert("Thanks for reaching out, " + contactName.value + "!");
    contactName.value = "";
    contactEmail.value = "";
    contactMessage.value = "";
  });
}