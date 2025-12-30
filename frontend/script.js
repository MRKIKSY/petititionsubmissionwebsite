document.getElementById("petitionForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const form = this;
  const submitBtn = form.querySelector("button");

  // Save original button text
  const originalText = submitBtn.textContent;

  // Set loading state
  submitBtn.textContent = "Submitting...";
  submitBtn.disabled = true;

  const formData = new FormData(form);

  try {
    const res = await fetch("http://127.0.0.1:5000/submit", {
      method: "POST",
      body: formData
    });

    const data = await res.json();

    if (data.success) {
      form.reset();

      const msg = document.getElementById("successMessage");
      msg.classList.remove("hidden");
      msg.innerHTML = `
        <strong>Thank you.</strong><br><br>
        Your allegation details concerning
        <strong>Dr Ifeanyi Onukwubiri of TMT Travels and Tours Limited</strong>
        have been successfully submitted to
        <strong>ELUYEFA CHAMBERS</strong> for legal review on behalf of
        <strong>Mr Scott Iguma</strong>.
      `;
    } else {
      alert("Submission failed. Please check your details and try again.");
    }

  } catch (err) {
    alert("An error occurred while submitting. Please try again.");
  } finally {
    // Restore button state
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});
