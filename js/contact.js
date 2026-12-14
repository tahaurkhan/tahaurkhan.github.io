(function () {
  const dmForm = document.getElementById("dmForm");
  if (!dmForm) return;

  // Contact form handler (Web3Forms + mailto fallback)
  dmForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const accessKey = document.getElementById("web3Key").value.trim();
    const status = document.getElementById("formStatus");

    if (accessKey) {
      status.textContent = "Sending...";
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: accessKey,
            name: name,
            email: email,
            subject: subject,
            message: message
          })
        });
        const data = await res.json();
        if (data.success) {
          status.textContent = "Message sent directly to Tahaur!";
          e.target.reset();
          return;
        }
      } catch (err) {
        // Falls back to mailto below if offline
      }
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:x.tahaur@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Opening your email app to send...";
  });
})();
