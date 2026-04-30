
   
      /* ===== EMAILJS INIT ===== */
      (function () {
        emailjs.init("MkqnC4M-xpGjjGgnK"); // Replace with EmailJS Public Key
      })();

      /* ===== CONTACT FORM ===== */
      (function () {
        const form = document.getElementById("contact-form");
        const toast = document.getElementById("toast");
        const toastMsg = document.getElementById("toast-message");
        const toastIcon = document.getElementById("toast-icon");

        function showToast(message, type = "success") {
          toastMsg.textContent = message;

          if (type === "success") {
            toastIcon.innerHTML =
              '<i data-lucide="check" class="w-4 h-4 text-green-400"></i>';
            toastIcon.className =
              "w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0";
          } else {
            toastIcon.innerHTML =
              '<i data-lucide="alert-circle" class="w-4 h-4 text-red-400"></i>';
            toastIcon.className =
              "w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0";
          }

          lucide.createIcons();
          toast.classList.add("show");
          setTimeout(() => toast.classList.remove("show"), 4000);
        }

        form.addEventListener("submit", function (e) {
          e.preventDefault();

          const name = form.name.value.trim();
          const email = form.email.value.trim();
          const message = form.message.value.trim();

          if (!name || !email || !message) {
            showToast("Please fill in all fields.", "error");
            return;
          }

          const btn = form.querySelector('button[type="submit"]');
          const originalText = btn.innerHTML;

          btn.innerHTML = `
            <svg class="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor"
                    stroke-width="3" stroke-linecap="round"
                    class="opacity-25"></circle>
                <path d="M4 12a8 8 0 018-8" stroke="currentColor"
                    stroke-width="3" stroke-linecap="round"
                    class="opacity-75"></path>
            </svg>
            Sending...
        `;

          btn.disabled = true;

          /* ===== SEND EMAIL ===== */
          emailjs.sendForm("service_i1enuvd", "template_d47a34i", form)
.then(() => {
   console.log("First email sent");
   return emailjs.sendForm("service_i1enuvd", "template_sq0n39d", form);
})
.then(() => {
   console.log("Second email sent");
   showToast("Message sent successfully!", "success");
})
.catch((error) => {
   console.log("ERROR:", error);
})
.finally(() => {
   btn.innerHTML = originalText;
   btn.disabled = false;
   lucide.createIcons();
});
        });
      })();

      /* ===== SMOOTH SCROLL ===== */   
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();

          const target = document.querySelector(this.getAttribute("href"));

          if (target) {
            target.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        });
      });