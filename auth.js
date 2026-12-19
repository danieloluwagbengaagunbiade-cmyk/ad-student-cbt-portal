
function studentEmail(type, number) {
  const id = number.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  const prefix = type === "Matric Number" ? "matric" : "jamb";
  return `${prefix}.${id}@students.adcbt.invalid`;
}

document.body.insertAdjacentHTML("afterbegin", `
<section id="studentAuth" style="max-width:450px;margin:30px auto;padding:20px;background:white;border-radius:12px;box-shadow:0 2px 12px #ddd">
  <h2 style="text-align:center">AD Student CBT Portal</h2>
  <h3 id="authTitle">Student Registration</h3>

  <div id="registerFields">
    <input id="fullName" placeholder="Full Name" style="width:100%;padding:12px;margin:8px 0">
    <select id="regType" style="width:100%;padding:12px;margin:8px 0">
      <option>Matric Number</option>
      <option>JAMB Number</option>
    </select>
  </div>

  <input id="regNumber" placeholder="Matric/JAMB Registration Number" style="width:100%;padding:12px;margin:8px 0">
  <input id="password" type="password" placeholder="Password (at least 6 characters)" style="width:100%;padding:12px;margin:8px 0">

  <button id="authButton" onclick="registerStudent()" style="width:100%;margin-top:12px">Create Account</button>

  <p id="authMessage" style="margin-top:12px"></p>

  <p style="text-align:center;margin-top:15px">
    <span id="switchText">Already registered?</span>
    <button onclick="switchAuth()" style="background:#173b72;color:white;padding:8px 12px">Login / Register</button>
  </p>
</section>
`);

let registerMode = true;

function switchAuth() {
  registerMode = !registerMode;
  document.getElementById("authTitle").textContent =
    registerMode ? "Student Registration" : "Student Login";
  document.getElementById("registerFields").style.display =
    registerMode ? "block" : "none";
  document.getElementById("authButton").textContent =
    registerMode ? "Create Account" : "Login";
  document.getElementById("authButton").onclick =
    registerMode ? registerStudent : loginStudent;
  document.getElementById("switchText").textContent =
    registerMode ? "Already registered?" : "New student?";
}

async function registerStudent() {
  const name = document.getElementById("fullName").value.trim();
  const type = document.getElementById("regType").value;
  const number = document.getElementById("regNumber").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("authMessage");

  if (!name || !number || password.length < 6) {
    message.textContent = "Enter your name, registration number and a password of at least 6 characters.";
    return;
  }

  message.textContent = "Creating your account...";

  const email = studentEmail(type, number);

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password
  });

  if (error) {
    message.textContent = error.message;
    return;
  }

  if (!data.session) {
    message.textContent =
      "Registration received. Email confirmation must be disabled for this username-based setup. Contact the portal administrator.";
    return;
  }

  const { error: profileError } = await supabaseClient
    .from("students")
    .insert({
      id: data.user.id,
      full_name: name,
      registration_type: type,
      registration_number: number
    });

  if (profileError) {
    message.textContent = "Account created, but profile setup failed: " + profileError.message;
    return;
  }

  message.textContent = "Account created successfully! You can now log in.";
  switchAuth();
}

async function loginStudent() {
  const type = document.getElementById("regType").value;
  const number = document.getElementById("regNumber").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("authMessage");

  if (!number || !password) {
    message.textContent = "Enter your registration number and password.";
    return;
  }

  message.textContent = "Logging in...";

  const { error } = await supabaseClient.auth.signInWithPassword({
    email: studentEmail(type, number),
    password
  });

  message.textContent = error
    ? error.message
    : "Login successful! Welcome to AD Student CBT Portal.";
}
