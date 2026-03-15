const API = window.location.origin && window.location.origin.startsWith("http")
    ? window.location.origin
    : "http://localhost:9090";

function setText(id, message) {
    const target = document.getElementById(id);
    if (target) {
        target.innerText = message;
    }
}

function escapeHtml(value) {
    const div = document.createElement("div");
    div.innerText = value ?? "";
    return div.innerHTML;
}

function signup() {
    const username = document.getElementById("username")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value;

    if (!username || !email || !password) {
        setText("result", "Please fill all fields.");
        return;
    }

    fetch(API + "/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
    })
        .then((res) => {
            if (!res.ok) {
                throw new Error("Signup failed");
            }
            return res.json();
        })
        .then(() => {
            setText("result", "Signup successful! You can login now.");
        })
        .catch((err) => {
            setText("result", err.message || "Unable to signup.");
        });
}

function login() {
    const username = document.getElementById("loginUsername")?.value.trim();
    const password = document.getElementById("loginPassword")?.value;

    if (!username || !password) {
        setText("loginResult", "Please enter username and password.");
        return;
    }

    fetch(API + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    })
        .then((res) => res.text())
        .then((message) => {
            setText("loginResult", message);

            if (message === "Login Successful") {
                localStorage.setItem("username", username);
                window.location.href = "chat.html";
            }
        })
        .catch(() => {
            setText("loginResult", "Unable to login right now.");
        });
}

function postUpdate() {
    const username = localStorage.getItem("username");
    const message = document.getElementById("message")?.value.trim();

    if (!username) {
        setText("chatResult", "Please login first.");
        return;
    }

    if (!message) {
        setText("chatResult", "Message cannot be empty.");
        return;
    }

    fetch(API + "/updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, message })
    })
        .then(async (res) => {
            if (!res.ok) {
                const errorBody = await res.json().catch(() => ({}));
                throw new Error(errorBody.message || "Unable to post update.");
            }
            return res.json();
        })
        .then(() => {
            document.getElementById("message").value = "";
            setText("chatResult", "");
            loadUpdates();
        })
        .catch((err) => {
            setText("chatResult", err.message || "Unable to post update.");
        });
}

function loadUpdates() {
    const updatesContainer = document.getElementById("updates");
    if (!updatesContainer) {
        return;
    }

    fetch(API + "/updates")
        .then((res) => res.json())
        .then((data) => {
            if (!Array.isArray(data) || data.length === 0) {
                updatesContainer.innerHTML = "<p>No updates yet. Start the chat.</p>";
                return;
            }

            const html = data
                .map((u) => {
                    const user = escapeHtml(u.username || "Unknown");
                    const msg = escapeHtml(u.message || "");
                    return "<p><b>" + user + "</b>: " + msg + "</p>";
                })
                .join("");

            updatesContainer.innerHTML = html;
        })
        .catch(() => {
            updatesContainer.innerHTML = "<p>Unable to load updates.</p>";
        });
}

function logout() {
    localStorage.removeItem("username");
    window.location.href = "login.html";
}

window.onload = function () {
    if (document.getElementById("updates")) {
        const currentUser = localStorage.getItem("username");
        setText("currentUser", currentUser ? "Logged in as: " + currentUser : "Not logged in");
        loadUpdates();
    }
};
