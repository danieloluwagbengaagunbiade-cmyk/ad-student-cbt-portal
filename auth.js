
document.body.insertAdjacentHTML("afterbegin", `
<style>
#student-gate {
  position: fixed;
  inset: 0;
  z-index: 999999;
  background: #f4f6fb;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  font-family: Arial, sans-serif;
}
#student-card {
  background: white;
  padding: 25px;
  border-radius: 12px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 3px 15px #0002;
}
#student-card input {
  width: 100%;
  padding: 13px;
  margin: 8px 0;
  box-sizing: border-box;
  border: 1px solid #ccc;
  border-radius: 6px;
}
#student-card button {
  width: 100%;
  padding: 13px;
  margin-top: 10px;
  background: #087443;
  color: white;
  border: 0;
  border-radius: 6px;
  font-weight: bold;
}
#student-card p { text-align: center; }
#student-card a { color: #087443; }
#auth-message { color: #b00020; }
</style>

<div id="student-gate">
  <div id="student-card">
    <h2>AD Student CBT Portal</h2>
    <div id="auth-form">
      <h3 id="form-heading">Student Login</h3>
      <input id="student-name" placeholder="Full name" style="display:none">
      <input id="student-email" type="email" placeholder="Email address">
      <input id="student-password" type="password" placeholder="Password">
      <button id="auth-submit">Login</button>
      <p><a href="#" id="auth-switch">Create an account</a></p>
    </div>
    <div id="student-dashboard" style="display:none">
      <h3>Welcome!</h3>
      <p id="welcome-name"></p>
      <p>You have logged in successfully.</p>
      <button id="enter-exam">Continue to courses</button>
      <button id="logout-button">Logout</button>
    </div>
    <p id="auth-message"></p>
  </div>
</div>
`);

const gate = document.getElementById("student-gate");
const authForm = document.getElementById("auth-form");
const dashboard = document.getElementById("student-dashboard");
const nameInput = document.getElementById("student-name");
const emailInput = document.getElementById("student-email");
const passwordInput = document.getElementById("student-password");
const message = document.getElementById("auth-message");
const mainContent = document.querySelector("main");
const footer = document.querySelector("footer");

if (mainContent) mainContent.style.display = "none";
if (footer) footer.style.display = "none";

let registerMode = false;

function showDashboard(user) {
  authForm.style.display = "none";
  dashboard.style.display = "block";
  document.getElementById("welcome-name").textContent =
    user.user_metadata?.full_name || user.email || "Student";
  message.textContent = "";
}

function showLogin() {
  dashboard.style.display = "none";
  authForm.style.display = "block";
  gate.style.display = "flex";
}

document.getElementById("auth-switch").onclick = function(event) {
  event.preventDefault();
  registerMode = !registerMode;
  nameInput.style.display = registerMode ? "block" : "none";
  document.getElementById("form-heading").textContent =
    registerMode ? "Student Registration" : "Student Login";
  document.getElementById("auth-submit").textContent =
    registerMode ? "Register" : "Login";
  this.textContent = registerMode ? "Already have an account? Login" : "Create an account";
  message.textContent = "";
};

document.getElementById("auth-submit").onclick = async function() {
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const fullName = nameInput.value.trim();

  message.textContent = "";

  if (!email || !password || (registerMode && !fullName)) {
    message.textContent = "Please fill in all required fields.";
    return;
  }

  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters.";
    return;
  }

  this.disabled = true;
  this.textContent = "Please wait...";

  try {
    if (registerMode) {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
          emailRedirectTo: "https://danieloluwagbengaagunbiade-cmyk.github.io/ad-student-cbt-portal/"
        }
      });

      if (error) throw error;

      if (data.session) {
        showDashboard(data.user);
      } else {
        message.textContent = "Registration successful. Confirm your email, then log in.";
      }
    } else {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;
      showDashboard(data.user);
    }
  } catch (error) {
    message.textContent = error.message;
  } finally {
    this.disabled = false;
    this.textContent = registerMode ? "Register" : "Login";
  }
};

document.getElementById("enter-exam").onclick = function() {
  gate.style.display = "none";
  if (mainContent) mainContent.style.display = "block";
  if (footer) footer.style.display = "block";
};

document.getElementById("logout-button").onclick = async function() {
  await supabaseClient.auth.signOut();
  if (mainContent) mainContent.style.display = "none";
  if (footer) footer.style.display = "none";
  gate.style.display = "flex";
  showLogin();
};

async function checkExistingSession() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (!error && data.session) {
    showDashboard(data.session.user);
  } else {
    showLogin();
  }
}

if (typeof supabaseClient !== "undefined") {
  checkExistingSession();
} else {
  message.textContent = "Connection setup error. Please refresh the page.";
}
