async function adminLogin(){
    const email = document.getElementById("adminEmail").value;
    const password = document.getElementById("adminPass").value;

    const res = await fetch("http://localhost:5000/api/admin/login",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({email,password})
    });

    const data = await res.json();

    if(data.token){
        localStorage.setItem("adminToken", data.token);
        document.getElementById("adminLogin").style.display="none";
        document.getElementById("dashboard").style.display="block";
    } else {
        alert(data.message);
    }
}

async function fetchBookings(){
    const res = await fetch("http://localhost:5000/api/admin/bookings",{
        headers:{ "Authorization": `Bearer ${localStorage.getItem("adminToken")}` }
    });

    const data = await res.json();
    const table = document.getElementById("bookingTable");

    data.forEach(b=>{
        const row = `<tr>
            <td>${b.user}</td>
            <td>${b.service}</td>
            <td>${b.price}</td>
            <td>${b.date}</td>
            <td>${b.location}</td>
        </tr>`;
        table.innerHTML += row;
    });
}
