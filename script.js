function handleLogin(event) {
    event.preventDefault();

    const usernameField = document.getElementById('username').value.trim();
    const passwordField = document.getElementById('password').value;
    const msg = document.getElementById('outputMessage');

    if (usernameField === "") {
        msg.innerText = "Username cannot be empty!";
        msg.style.color = "red";
        msg.style.display = "block";
    } 
    else if (passwordField.length < 6) {
        msg.innerText = "Password must be at least 6 characters!";
        msg.style.color = "red";
        msg.style.display = "block";
    } 
    else {
        msg.innerText = "Successfully Logged In!";
        msg.style.color = "green";
        msg.style.display = "block";
        
        document.getElementById('login-form').reset();
    }
}