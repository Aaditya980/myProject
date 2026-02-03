console.log("Token for profile fetch:", localStorage.getItem("authToken"));

const baseURL = "http://localhost:5000/api";
const token = localStorage.getItem("authToken");

// Redirect if not logged in
if (!token) {
    alert("Please log in to access your profile.");
    window.location.href = "./login.html";
}

// Fetch user details
async function loadProfile() {
    try {
        const res = await fetch(`${baseURL}/users/profile`, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        const data = await res.json();
        console.log("API Response:", data);

        if (!res.ok) {
            alert(data.message || "Session expired, please login again.");
            window.location.href = "./login.html";
            return;
        }

        const name = data.name || "User";
        const email = data.email || "No email available";

        const hour = new Date().getHours();
        let greetMsg = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

        document.getElementById("greeting").innerText = `${greetMsg}, ${name} 👋`;
        document.getElementById("emailDisplay").innerText = `Email: ${email}`;

        const bookings = data.bookings || [];
        const bookingList = document.getElementById("bookingList");
        bookingList.innerHTML = "";

        if (bookings.length === 0) {
            bookingList.innerHTML = "<p style='color:gray;'>No bookings yet.</p>";
            return;
        }

        bookings.forEach(b => {
            const div = document.createElement("div");
            div.classList.add("booking-card");

            div.innerHTML = `
                <h3>${b.serviceName}</h3>
                <p><strong>Date:</strong> ${b.eventDate}</p>
                <p><strong>Location:</strong> ${b.location}</p>
                <p><strong>Price:</strong> ₹${b.price}</p>
            `;

            bookingList.appendChild(div);
        });

    } catch (error) {
        console.error(error);
        alert("Server error. Try again later.");
    }
}

// Logout
function logout() {
    localStorage.removeItem("authToken");
    alert("Logged out successfully!");
    window.location.href = "../homepage.html";
}

function goHome() {
    window.location.href = "../homepage.html";
}

loadProfile();


async function cancelBooking(id) {
  if (!confirm("Are you sure you want to cancel this booking?")) return;

  const token = localStorage.getItem("authToken");

  const res = await fetch(`http://localhost:5000/api/bookings/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  const data = await res.json();
  alert(data.message);

  loadProfile(); // Refresh list
}

