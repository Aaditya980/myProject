// ----------------- REGISTER USER -----------------
async function registerUser() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    alert(data.message);

    //👇👇👇 REDIRECT LINE (ONLY THIS IS ADDED)
    if (res.ok) {
      alert("Registration Successful! Please verify OTP sent to your email.");
      localStorage.setItem("verifyEmail", email); // email save
      window.location.href = "../pages/send-otp.html"; // redirect
    }

  } catch (err) {
    alert("Error connecting backend");
  }
}// ----------------- REGISTER USER -----------------
/* async function registerUser() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      alert(data.message || "Registration successful!");
      window.location.href = "login.html"; // Redirect after success (optional)
    } else {
      alert(data.message || "Something went wrong!");
    }

  } catch (error) {
    console.error(error);
    alert("Server error. Try again later.");
  }
}
 */



// ----------------- LOGIN USER -----------------
async function loginUser() {
  const email = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value.trim();

  if (!email || !password) {
    alert("Please enter both email & password!");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("authToken", data.token);
      alert("Login Successful!");

      console.log("Saving token:", data.token);
      console.log("Stored token:", localStorage.getItem("authToken"));

      console.log(window.location.href);
      window.location.href = "../homepage.html";
    } else {
      alert(data.message);
    }
  } catch (err) {
    console.error(err);
    alert("Server error");
  }
}

// ----------------- VERIFY OTP -----------------
async function verifyOtp() {
  const otp = document.getElementById("otp")?.value.trim();
  const email = localStorage.getItem("verifyEmail");  // <-- FIXED

  if (!otp) {
    alert("Enter OTP");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp })
    });
    
    // Save token and user data
    //localStorage.setItem("token", res.data.token);
    //localStorage.setItem("user", JSON.stringify(res.data.user));



    const data = await res.json();

    if (res.ok) {
      alert("OTP Verified Successfully!");
      localStorage.removeItem("verifyEmail"); // optional cleanup
      window.location.href = "login.html";
    } else {
      alert(data.message);
    }

  } catch (err) {
    console.error(err);
    alert("Error verifying OTP");
  }
}



async function sendOtp() {
  const email = localStorage.getItem("emailForOtp") || document.getElementById("email")?.value.trim();

  if (!email) {
    alert("Email missing! Register again.");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    const data = await res.json();

    if (res.ok) {
      alert(`OTP sent to ${email}`);
      window.location.href = "../pages/verify-otp.html";
    } else {
      alert(data.message);
    }

  } catch (err) {
    console.error(err);
    alert("Error sending OTP");
  }
}
