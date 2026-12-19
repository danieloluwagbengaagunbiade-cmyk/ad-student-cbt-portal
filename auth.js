
document.body.insertAdjacentHTML("afterbegin", `
  <section id="student-auth" style="max-width:400px;margin:30px auto;padding:20px;background:white;border-radius:12px;box-shadow:0 2px 12px #ccc;font-family:Arial">
    <h2 id="auth-title">Student Registration</h2>

    <input id="full-name" placeholder="Full Name" style="width:100%;padding:12px;margin:8px 0;box-sizing:border-box">

    <input id="student-email" type="email" placeholder="Email Address" style="width:100%;padding:12px;margin:8px 0;box-sizing:border-box">

    <input id="student-password" type="password" placeholder="Password (minimum 6 characters)" style="width:100%;padding:12px;margin:8px 0;box-sizing:border-box">

    <button id="auth-submit" style="width:100%;padding:13px;background:#0759c7;color:white;border:0;border-radius:6px">Register</button>

    <p id="auth-message"></p>

    <p id="auth-switch" style="cursor:pointer;color:#0759c7">Already registered? Login</p>
  </section>
`);

let registerMode = true;

const title = document.getElementById("auth-title");
const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("student-email");
const passwordInput = document.getElementById("student-password");
const submitButton = document.getElementById("auth-submit");
const message = document.getElementById("auth-message");
const switchButton = document.getElementById("auth-switch");

switchButton.onclick = () => {
  registerMode = !registerMode;

  title.textContent = registerMode
    ? "Student Registration"
    : "Student Login";

  nameInput.style.display = registerMode ? "block" : "none";

  submitButton.textContent = registerMode ? "Register" : "Login";

  switchButton.textContent = registerMode
    ? "Already registered? Login"
    : "New student? Register";

  message.textContent = "";
};

submitButton.onclick = async () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password || (registerMode && !name)) {
    message.textContent = "Please fill in all required fields.";
    return;
  }

  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters.";
    return;
  }

  submitButton.disabled = true;
  message.textContent = "Connecting...";

  try {
    if (registerMode) {
      const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: password,
        options: {
          emailRedirectTo: "https://danieloluwagbengaagunbiade-cmyk.github.io/ad-student-cbt-portal/",
          data: {
            full_name: name
          }
        }
      });

      if (error) throw error;

      if (data.session) {
        message.textContent = "Registration successful! You can now continue.";
      } else {
        message.textContent = "Registration received! Check your email and confirm your account.";
      }

    } else {
      const { error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
      });

      if (error) throw error;

      message.textContent = "Login successful! Welcome to AD Student CBT Portal.";
    }

  } catch (error) {
    message.textContent = error.message || "Connection failed. Please try again.";
  } finally {
    submitButton.disabled = false;
  }
};
