document.getElementById("read-more-btn").addEventListener("click", function () {
  const moreText = document.getElementById("more-text");
  const btn = this;

  if (moreText.style.display === "none") {
    moreText.style.display = "inline";
    btn.textContent = "Read Less";
  } else {
    moreText.style.display = "none";
    btn.textContent = "Read More";
  }
});
document.getElementById("admissionForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent page reload

  let name = document.getElementById("name").value.trim();
  let age = document.getElementById("age").value.trim();
  let contact = document.getElementById("contact").value.trim();
  let email = document.getElementById("email").value.trim();
  
  // Check if any radio is checked
  let genderRadio = document.querySelector('input[name="Gender"]:checked');
  let gender = genderRadio ? genderRadio.value : null;

  if (!name || !age || !contact || !email || !gender) {
    alert("⚠️ Please fill all fields including Gender before submitting!");
    return; // Stop the submission
  }

  // All fields are filled, show success
  alert(
    "Form Submitted Successfully!\n\n" +
    "Name: " + name + "\n" +
    "Age: " + age + "\n" +
    "Contact: " + contact + "\n" +
    "Email: " + email + "\n" +
    "Gender: " + gender
  );

  // Reset form after successful submit
  document.getElementById("admissionForm").reset();
});




