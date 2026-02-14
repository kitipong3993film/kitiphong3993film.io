function checkPassword() {
    var password = document.getElementById("password").value;

    if (password === "1234") {

        document.body.classList.remove("loaded"); // fade out

        setTimeout(function() {
            window.location.href = "love.html";
        }, 500);

    } else {
        document.getElementById("message").innerHTML = "❌ ไม่เชื่อครับโม้";
        document.getElementById("message").style.color = "red";
    }
}