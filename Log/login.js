const form = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const messageEl = document.getElementById("message");

async function loadUsers() {
    const response = await fetch("./users.json", { cache: "no-store" });
    if (!response.ok) {
        throw new Error("Impossible de charger users.json");
    }
    const data = await response.json();
    return Array.isArray(data.users) ? data.users : [];
}

function setMessage(text, type) {
    messageEl.textContent = text;
    messageEl.className = `message ${type}`;
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!username || !password) {
        setMessage("Veuillez remplir tous les champs.", "error");
        return;
    }

    try {
        const users = await loadUsers();
        const matchedUser = users.find(
            (user) => user.username === username && user.password === password
        );

        if (matchedUser) {
            sessionStorage.setItem(
                "currentUser",
                JSON.stringify({ username: matchedUser.username, role: matchedUser.role })
            );
            setMessage(`Bienvenue, ${matchedUser.username} (${matchedUser.role}).`, "success");
            // Exemple de redirection : window.location.href = "dashboard.html";
        } else {
            setMessage("Identifiant ou mot de passe incorrect.", "error");
        }
    } catch (error) {
        console.error(error);
        setMessage("Erreur technique lors de la vérification.", "error");
    }
});
