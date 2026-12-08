// AquaWave Swimming Academy - basic JavaScript booking demo
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  const dateInput = document.getElementById("date");
  const message = document.getElementById("message");

  // Set today's date as the earliest selectable date.
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  dateInput.min = `${year}-${month}-${day}`;

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("course").value;
    const date = dateInput.value;

    if (!name || !email || !course || !date) {
      message.style.color = "#b42318";
      message.textContent = "Please complete all required fields.";
      return;
    }

    message.style.color = "#087443";
    message.textContent =
      `Thanks, ${name}! Your ${course} booking request for ${date} has been prepared.`;

    // This is a front-end demo. It does not store or send the form details.
    bookingForm.reset();
  });
}
