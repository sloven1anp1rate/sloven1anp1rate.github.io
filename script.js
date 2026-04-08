// ELEMENTI
const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");
const confirmLogin = document.getElementById("confirmLogin");
const toast = document.getElementById("toast");
const emailInput = document.getElementById("emailInput");
const passInput = document.getElementById("passInput");

// NASTAVI EMAIL + GESLO
const VALID_EMAIL = "test";
const VALID_PASSWORD = "test";

// ODPIRANJE / ZAPIRANJE MODALA
loginBtn.addEventListener("click", () => {
    loginModal.classList.add("show");
});

closeLogin.addEventListener("click", () => {
    loginModal.classList.remove("show");
});

// KLIK IZVEN MODALA
loginModal.addEventListener("click", (e) => {
    if (e.target === loginModal) loginModal.classList.remove("show");
});

// LOGIN LOGIKA
confirmLogin.addEventListener("click", () => {
    const email = emailInput.value.trim();
    const pass = passInput.value.trim();

    if (email === VALID_EMAIL && pass === VALID_PASSWORD) {
        window.location = "protected.html";
    } else {
        showToast("Napačen email ali geslo");
    }
});

// TOAST FUNKCIJA
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
}

// COPY WALLET
document.querySelectorAll(".copy-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const wallet = btn.dataset.wallet;
        navigator.clipboard.writeText(wallet);
        showToast("Naslov kopiran v odložišče");
    });
});

// DONATE BTN
document.querySelectorAll(".donate-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        showToast("Preusmerjam na uradno menjalnico…");
    });
});
