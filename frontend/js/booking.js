// Store selected service
function bookService(serviceName, priceRange) {
    localStorage.setItem("selectedService", serviceName);
    localStorage.setItem("servicePrice", priceRange);

    window.location.href = "booking.html";
}

// Debugging
//console.log("Token before submitBooking:", localStorage.getItem("authToken"));

async function submitBooking() {
    const userToken = localStorage.getItem("authToken");

    //console.log("Token found:", userToken);

    if (!userToken) {
        alert("Please login first!");
        window.location.href = "../pages/login.html";
        return;
    }

    const date = document.getElementById("date").value.trim();
    const location = document.getElementById("location").value.trim();

    if (!date || !location) {
        alert("Please fill all fields!");
        return;
    }

    const bookingData = {
        serviceName: localStorage.getItem("selectedService"),
        priceRange: localStorage.getItem("servicePrice"),
        eventDate: date,
        location
    };

    try {
        const res = await fetch("http://localhost:5000/api/bookings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${userToken}`
            },
            body: JSON.stringify(bookingData)
        });

        const data = await res.json();

        if (res.ok) {
            alert("Booking Confirmed Successfully!");
            window.location.href = "../pages/profile.html";
        } else {
            alert(data.message || "Booking failed");
        }

    } catch (err) {
        console.error("🔥 Error submitting booking:", err);
        alert("Server Error");
    }
}
