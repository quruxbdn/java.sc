function openChapter() {

  let select = document.getElementById("chapterSelect");
  let chapter = select.value;
  let content = document.getElementById("chapterContent");


  if (chapter === "chapter1") {
    content.innerHTML = `
      <h2>Chapter 1: If & If Else</h2>
      <pre>
let age = 18;
if (age >= 18) {
  output.innerHTML += "You are an adult.<br>";
} else {
  output.innerHTML += "You are a minor.<br>";
}

let marks = 75;
if (marks >= 50) {
  output.innerHTML += "You passed the exam.<br>";
} else {
  output.innerHTML += "You failed.<br>";
}
      </pre>
      <button class="run-btn" onclick="runChapter1()">▶ Run Code</button>
      <div id="output"></div>
    `;
  }

  else if (chapter === "chapter2") {
    content.innerHTML = `
      <h2>Chapter 2: For & While Loops</h2>
      <pre>
for (let d = 1; d <= 3; d++) {
  output.innerHTML += "Day " + d + ": dhar dhaqid<br>";
}

let w = 1;
while (w <= 3) {
  output.innerHTML += "Glass " + w + ": cab biyo<br>";
  w++;
}
      </pre>
      <button class="run-btn" onclick="runChapter2()">▶ Run Code</button>
      <div id="output"></div>
    `;
  }

  else if (chapter === "assignment") {
    content.innerHTML = `
      <h2>Assignment: Create User Account</h2>
      <form id="signupForm">
        <input type="text" id="fullname" placeholder="Full Name"><br>
        <input type="text" id="username" placeholder="Username"><br>
        <input type="email" id="email" placeholder="Email"><br>
        <input type="password" id="password" placeholder="Password"><br>
        <input type="password" id="confirmPassword" placeholder="Confirm Password"><br>
        <input type="button" value="Create Account" onclick="createUser()">
      </form>
    `;
  }

  else {
    content.innerHTML = "<p>Please select a chapter first.</p>";
  }
}

// Chapter 1
function runChapter1() {
  let output = document.getElementById("output");
  output.innerHTML = "";
  output.innerHTML += "You are an adult.<br>";
  output.innerHTML += "You passed the exam.<br>";
}

// Chapter 2
function runChapter2() {
  let output = document.getElementById("output");
  output.innerHTML = "";

  for (let d = 1; d <= 3; d++) {
    output.innerHTML += "Day " + d + ": dhar dhaqid<br>";
  }

  let w = 1;
  while (w <= 3) {
    output.innerHTML += "Glass " + w + ": cab biyo<br>";
    w++;
  }
}

// Assignment
let attempts = 3;
function createUser() {
  if (attempts <= 0) {
    alert("Registration disabled. No attempts left.");
    return;
  }

  let fullname = document.getElementById("fullname").value.trim();
  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;

  if (!fullname || !username || !email || !password || !confirmPassword) {
    handleFailure("Please fill in all fields!");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    handleFailure("Invalid email address!");
    return;
  }

  if (password !== confirmPassword) {
    handleFailure("Passwords do not match!");
    return;
  }

  if (password.length < 4) {
    handleFailure("Password must be at least 4 characters long!");
    return;
  }

  alert("User account created successfully! Welcome, " + fullname + " 🎉");
  document.getElementById("signupForm").reset();
  attempts = 3;
}

function handleFailure(message) {
  attempts--;
  if (attempts > 0) {
    alert(message + " You have " + attempts + " attempts left.");
  } else {
    alert("No attempts left. Form disabled.");
    document.getElementById("signupForm").querySelectorAll("input").forEach(inp => inp.disabled = true);
  }
}