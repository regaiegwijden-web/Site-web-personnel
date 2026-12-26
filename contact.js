const nom = document.getElementById("nom");
const email = document.getElementById("email");

nom.placeholder = "Ex : Aaa";
email.placeholder = "Ex : exemple@gmail.com";

nom.addEventListener("input", function () {
    const ok = /^[A-ZÀ-ÖØ-Þ][^0-9]*$/.test(nom.value);
    nom.setCustomValidity(ok ? "" : "Le nom doit commencer par une majuscule, sans chiffres.");
});

email.addEventListener("input", function () {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
    email.setCustomValidity(ok ? "" : "Email invalide (ex : exemple@gmail.com).");
});