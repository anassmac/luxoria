// Inizializza AOS (animazioni)
AOS.init({ duration: 1000, once: true });

// Funzione per rendere i pulsanti PayPal
function renderPayPalButton(containerId, price) {
  paypal.Buttons({
    createOrder: (data, actions) => {
      return actions.order.create({
        purchase_units: [{ amount: { value: price } }]
      });
    },
    onApprove: (data, actions) => {
      return actions.order.capture().then(details => {
        alert('Payment completed by ' + details.payer.name.given_name);
      });
    }
  }).render(containerId);
}

// Crea i pulsanti dopo il caricamento pagina
document.addEventListener("DOMContentLoaded", () => {
  renderPayPalButton('#paypal-button-1', '13000');
  renderPayPalButton('#paypal-button-2', '14000');
  renderPayPalButton('#paypal-button-3', '15000');
});

// Cambio lingua
const langEN = document.getElementById("lang-en");
const langFR = document.getElementById("lang-fr");
const elements = document.querySelectorAll("[data-en]");

function switchLang(lang) {
  elements.forEach(el => {
    el.innerHTML = el.getAttribute(`data-${lang}`);
  });
  document.querySelectorAll(".lang-toggle span").forEach(s => s.classList.remove("active"));
  document.getElementById(`lang-${lang}`).classList.add("active");
  localStorage.setItem("luxoria-lang", lang);
}

langEN.addEventListener("click", () => switchLang("en"));
langFR.addEventListener("click", () => switchLang("fr"));

// Carica lingua salvata
window.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("luxoria-lang") || "en";
  switchLang(savedLang);
});