// === JavaScript for WanderWorld ===

// 1. Change background color
document.getElementById("colorBtn")?.addEventListener("click", function() {
    const colors = ["#ff9ff3", "#feca57", "#48dbfb", "#1dd1a1", "#5f27cd"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
});

// 2. Add new travel tip dynamically
document.getElementById("tipBtn")?.addEventListener("click", function() {
    const tipsList = document.querySelector(".tips ul");
    const newTip = document.createElement("li");
    newTip.textContent = "Book flights on Tuesdays for better prices!";
    tipsList.appendChild(newTip);
});

// 3. Show form alert with a loop and condition
const form = document.querySelector("form");
form?.addEventListener("submit", function(event) {
    event.preventDefault();
    const fields = ["name", "email", "message"];
    let allFilled = true;

    for (let i = 0; i < fields.length; i++) {
        const value = document.getElementById(fields[i]).value.trim();
        if (value === "") {
            allFilled = false;
            break;
        }
    }

    if (allFilled) {
        alert("Thanks for contacting WanderWorld! 🌍");
        form.reset();
    } else {
        alert("Please fill in all required fields.");
    }
});
