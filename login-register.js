const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");

sign_up_btn.addEventListener("click", () => {
  container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener("click", () => {
  container.classList.remove("sign-up-mode");
});

// password checker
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
