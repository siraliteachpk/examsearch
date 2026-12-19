// =========================================================================
// CONFIGURATION: Apna Google Apps Script Web App URL yahan paste karein
const CONTACT_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwyFA_UD2vVx_wpld-x9d2jbt1WMCdUDurtRhR-3WlqytRXK1GSy85wG5BX6p12Djj0gA/exec";
const WHATSAPP_NUMBER = "923181189084";
// =========================================================================

document.addEventListener("DOMContentLoaded", function () {
    const yearSpan = document.getElementById("yearSpan");
    if (yearSpan) yearSpan.innerText = new Date().getFullYear();

    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const submitBtn = document.getElementById("submitBtn");
        const formAlert = document.getElementById("formAlert");
        const name = document.getElementById("userName").value.trim();
        const email = document.getElementById("userEmail").value.trim();
        const subject = document.getElementById("userSubject").value.trim();
        const message = document.getElementById("userMessage").value.trim();

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';

        const formData = new FormData(contactForm);

        // 1. Google Sheets mein data record karein (bina page refresh kiye)
        fetch(CONTACT_SCRIPT_URL, {
            method: "POST",
            body: formData,
            mode: "no-cors"
        })
        .then(() => {
            // 2. Screen par confirmation message show karein
            formAlert.classList.remove("d-none");
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="bi bi-send-fill me-1"></i> Send Message';

            // 3. WhatsApp (+923181189084) par pre-defined message open karein
            const waText = `Assalam-o-Alaikum Team ExamSearch!%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Email:* ${encodeURIComponent(email)}%0A*Criteria:* ${encodeURIComponent(subject)}%0A*Message:* ${encodeURIComponent(message)}`;
            const waUrl = `https://wa.me{WHATSAPP_NUMBER}?text=${waText}`;
            window.open(waUrl, "_blank");
        })
        .catch(error => {
            console.error("Error:", error);
            alert("Message send karne mein masla aaya. Dobara koshish karein.");
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="bi bi-send-fill me-1"></i> Send Message';
        });
    });
});
