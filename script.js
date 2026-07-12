function login() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
        alert("Please enter Username and Password");
        return;
    }

    // Demo Login
    if (username === "gopika" && password === "1234") {

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("dashboard").style.display = "block";

        document.getElementById("welcome").innerHTML =
            "Welcome, " + username + " 👋";

        updateDateTime();

        setInterval(updateDateTime, 1000);

    } else {

        alert("Invalid Username or Password");

    }

}

function updateDateTime() {

    let now = new Date();

    let date = now.toDateString();

    let time = now.toLocaleTimeString();

    document.getElementById("date").innerHTML = "📅 " + date;

    document.getElementById("time").innerHTML = "🕒 " + time;

}

function logout() {

    location.reload();

}