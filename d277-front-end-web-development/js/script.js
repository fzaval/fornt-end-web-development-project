
document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const confirmEmail = document.getElementById("confirm-email").value.trim().toLowerCase();

    if (email !== confirmEmail) {
        alert("The email addresses do not match. Please check them and try again.");
    } else {
        alert("Thank you! Your form has been completed.");
    }
});
