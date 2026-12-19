
document.body.insertAdjacentHTML("afterbegin", `
  <section id="student-auth" style="max-width:400px;margin:30px auto;padding:20px;background:white;border-radius:12px;box-shadow:0 2px 12px #ccc;font-family:Arial">
    <h2 id="auth-title">Student Registration</h2>
    <input id="full-name" placeholder="Full Name" style="width:100%;padding:12px;margin:8px 0;box-sizing:border-box">
    <input id="student-email" type="email" placeholder="Email Address" style="width:100%;padding:12px;margin:8px 0;box-sizing:border-box">
    <input id="student-password" type="password" placeholder="Password" style="width:100%;padding:12px;margin:8px 0;box-sizing:border-box">
    <button id="auth-submit" style="width:100%;padding:13px;background:#0759c7;color:white;border:0;border-radius:6px">Register</button>
    <p id="auth-message"></p>
    <p id="auth-switch" style="cursor:pointer;color:#0759c7">Already registered? Login</p>
  </section>

  <section id="student-dashboard" style="display:none;max-width:600px;margin:25px auto;padding:25px;background:#eaf3ff;border-radius:12px;font-family:Arial">
    <h2>AD Student CBT Dashboard</h2>
    <h3 id="student-welcome"></h3>
    <p>Your account is active. Choose a course below to practise.</p>
    <button id="student-logout" style="padding:12px 25px;background:#d93025;color:white;border:0;border-radius:6px">Logout</button>
  </section>
`);

const authBox = document.getElementById("student-auth");
const dashboard = document.getElementById("student-dashboard");
const mainContent = document.querySelector("main");
const footer = document.querySelector("footer");

if (mainContent) mainContent.style.display = "none";
if (footer) footer.style.display = "none";
const mainContent = document.querySelector("main");
const footer = document.querySelector("footer");

let registerMode = true;

if (mainContent) mainContent.style.display = "none";
if (footer) footer.style.display = "none";

const title = document.getElementById("auth-title");
const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("student-email");
const passwordInput = document.getElementById("student-password");
const submitButton = document.getElementById("auth-submit");
const message = document.getElementById("auth-message");
const switchButton = document.getElementById("auth-switch");

function showDashboard(user) {
  if (mainContent) mainContent.style.display = "block";
if (footer) footer.style.display = "block";
  authBox.style.display = "none";
  dashboard.style.display = "block";

  if (mainContent) mainContent.style.display = "block";
  if (footer) footer.style.display = "block";

  const name = user.user_metadata?.full_name || user.email;
  document.getElementById("student-welcome").textContent =
    `Welcome, ${name}!`;
}

switchButton.onclick = () => {
  registerMode = !registerMode;
  title.textContent = registerMode ? "Student Registration" : "Student Login";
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
  message.textContent = "Please wait...";

  try {
    if (registerMode) {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: "https://danieloluwagbengaagunbiade-cmyk.github.io/ad-student-cbt-portal/",
          data: { full_name: name }
        }
      });

      if (error) throw error;

      message.textContent = data.session
        ? "Registration successful! You can now log in."
        : "Check your email to confirm your account.";
    } else {
      const { data, error } =
        await supabaseClient.auth.signInWithPassword({ email, password });

      if (error) throw error;

      showDashboard(data.user);
    }
  } catch (error) {
    message.textContent = error.message;
  } finally {
    submitButton.disabled = false;
  }
};

document.getElementById("student-logout").onclick = async () => {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    message.textContent = error.message;
    return;
  }

  dashboard.style.display = "none";if (mainContent) mainContent.style.display = "none";
if (footer) footer.style.display = "none";
  authBox.style.display = "block";
  if (mainContent) mainContent.style.display = "none";
  if (footer) footer.style.display = "none";

  registerMode = false;
  title.textContent = "Student Login";
  nameInput.style.display = "none";
  submitButton.textContent = "Login";
  message.textContent = "You have logged out.";
};

async function checkExistingSession() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (!error && data.session) {
    showDashboard(data.session.user);
  }
}

checkExistingSession();
