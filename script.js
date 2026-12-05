const nameRegex = /^[a-zA-Z]{3,}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\d{10}$/;
const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d).{6,}$/;
class User {
    constructor(name, email, phone, password) {
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.password = password;
    }
    toJSON() {
        return {
            name: this.name,
            email: this.email,
            phone: this.phone
        };
    }
}
const form = document.getElementById("myForm");
form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const passwordError = document.getElementById("passwordError");

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    passwordError.textContent = "";

    let Check = true;
    if (!nameRegex.test(name)) {
        nameError.textContent = "Name en azi 3 herfden ibaret olmalidir !!!";
        Check = false;
    }
    if (!emailRegex.test(email)) {
        emailError.textContent = "Gmail duzgun daxil edilmeyib !!!";
        Check = false;
    }
    if (!phoneRegex.test(phone)) {
        phoneError.textContent = "Phone Number 10 reqemden ibaret olmalidir !!!";
        Check = false;
    }
    if (!passwordRegex.test(password)) {
        passwordError.textContent = "Pasword en azi 6 simvoldan ibaret olmalidir ve en azi 1 reqem ve 1 herf olmalidir !!!";
        Check = false;
    }
    if (!Check) return;
    const user = new User(name, email, phone, password);
    const jsonData = JSON.stringify(user);
    document.cookie = `user=${encodeURIComponent(jsonData)}; max-age=86400; path=/`;
    displayUser();
});
function displayUser() {
    const cookies = document.cookie.split("; ");
    const userCookie = cookies.find(cookie =>
        cookie.startsWith("user=")
    );
    const result = document.getElementById("result");
    if (userCookie) {
        const jsonData = decodeURIComponent(
            userCookie.substring(5)
        );
        const user = JSON.parse(jsonData);
        result.innerHTML = `
            <p>Name: ${user.name}</p>
            <p>Gmail: ${user.email}</p>
            <p>Phone: ${user.phone}</p>
        `;
    } else {
        result.textContent = "Didn't find any user data in cookies.";
    }
}
document.getElementById("deleteBtn").addEventListener("click", function() {
    document.cookie = "user=; max-age=0; path=/";
    displayUser();
});
displayUser();
