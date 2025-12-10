let toggleBtn = document.getElementById("input");

// initial check (agar checked ho to dark mode)
if (toggleBtn.checked) {
    document.body.classList.add("dark");
}

toggleBtn.addEventListener("change", function () {
    if (this.checked) {
        document.body.classList.add("dark");   // dark mode ON
    } else {
        document.body.classList.remove("dark"); // dark mode OFF
    }
});
