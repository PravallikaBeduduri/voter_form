document.getElementById("voterForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const dob = new Date(document.getElementById("dob").value);
    const today = new Date();

    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }

    const result = document.getElementById("result");
    if (age >= 18) {
        result.style.color = "green";
        result.textContent = "You are eligible to vote! ✅";
    } else {
        result.style.color = "red";
        result.textContent = "You are not eligible to vote. ❌ Must be at least 18 years old.";
    }
});