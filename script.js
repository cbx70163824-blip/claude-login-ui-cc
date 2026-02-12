(() => {
  const form = document.getElementById("login-form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const toggleBtn = document.getElementById("toggle-password");
  const iconEye = toggleBtn.querySelector(".icon-eye");
  const iconEyeOff = toggleBtn.querySelector(".icon-eye-off");
  const googleBtn = document.getElementById("google-btn");

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      emailError.textContent = "Email is required.";
      emailInput.classList.add("invalid");
      return false;
    }
    if (!EMAIL_RE.test(value)) {
      emailError.textContent = "Please enter a valid email address.";
      emailInput.classList.add("invalid");
      return false;
    }
    emailError.textContent = "";
    emailInput.classList.remove("invalid");
    return true;
  }

  function validatePassword() {
    const value = passwordInput.value;
    if (!value) {
      passwordError.textContent = "Password is required.";
      passwordInput.classList.add("invalid");
      return false;
    }
    if (value.length < 8) {
      passwordError.textContent = "Password must be at least 8 characters.";
      passwordInput.classList.add("invalid");
      return false;
    }
    passwordError.textContent = "";
    passwordInput.classList.remove("invalid");
    return true;
  }

  // Clear errors on input
  emailInput.addEventListener("input", () => {
    if (emailInput.classList.contains("invalid")) validateEmail();
  });

  passwordInput.addEventListener("input", () => {
    if (passwordInput.classList.contains("invalid")) validatePassword();
  });

  // Show/hide password toggle
  toggleBtn.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    iconEye.classList.toggle("hidden", isPassword);
    iconEyeOff.classList.toggle("hidden", !isPassword);
    toggleBtn.setAttribute(
      "aria-label",
      isPassword ? "Hide password" : "Show password"
    );
  });

  // Form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailValid = validateEmail();
    const passwordValid = validatePassword();

    if (!emailValid) {
      emailInput.focus();
      return;
    }
    if (!passwordValid) {
      passwordInput.focus();
      return;
    }

    // Demo: show success
    alert("Sign in successful! (demo)");
  });

  // Google button demo
  googleBtn.addEventListener("click", () => {
    alert("Google sign-in is not connected. This is a demo.");
  });
})();
