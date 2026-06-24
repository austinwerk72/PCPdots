// WAFFLE MENU JS

function toggleWaffle() {
    const menu = document.getElementById("waffleDropdown");
    menu.style.display = (menu.style.display === "flex") ? "none" : "flex";
}

// GET STARTED BUTTON JS

function showAuthButtons() {
    // Hide the "Get Started" button
    document.getElementById("startBtn").style.display = "none";

    // Show login + signup
    const auth = document.getElementById("authButtons");
    auth.style.display = "flex";

    // Animate in
    setTimeout(() => {
        auth.style.opacity = "1";
        auth.style.transform = "scale(1)";
    }, 10);
}
