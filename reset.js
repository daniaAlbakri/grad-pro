document.getElementById("password").addEventListener("input", function () {
    const password = this.value;
    const upperCasePattern = /[A-Z]/;
    const lowerCasePattern = /[a-z]/;
    const numberPattern = /[0-9]/;
    const symbolPattern = /[!@#$%^&*(){}><,./:;'+_=-|]/;
  
    updateValidation("uppercase", upperCasePattern.test(password));
    updateValidation("lowercase", lowerCasePattern.test(password));
    updateValidation("number", numberPattern.test(password));
    updateValidation("symbol", symbolPattern.test(password));
  });
  
  function updateValidation(elementId, isValid) {
    const element = document.getElementById(elementId);
    const icon = element.querySelector("i");
  
    if (isValid) {
      element.classList.remove("invalid");
      element.classList.add("valid");
      icon.classList.remove("bi-shield-x");
      icon.classList.add("bi-shield-check");
    } else {
      element.classList.remove("valid");
      element.classList.add("invalid");
      icon.classList.remove("bi-shield-check");
      icon.classList.add("bi-shield-x");
    }
  }

  // Check if passwords match
  document.querySelector('input[type="submit"]').addEventListener("click", function (event) {
    event.preventDefault(); // Prevent form submission to check passwords first
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    const messageElement = document.getElementById("message");

    if (password !== confirmPassword) {
        messageElement.textContent = "Passwords do not match!";
        messageElement.style.color = "red";
    } else {
        messageElement.textContent = ""; // Clear the message if passwords match
        alert("Password changed successfully!");
        // Here you can proceed with the password reset process, such as form submission
    }
});