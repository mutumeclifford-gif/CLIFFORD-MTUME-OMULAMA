// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navigation = document.getElementById("navigation");

menuBtn.addEventListener("click", function () {
    navigation.classList.toggle("active");
});

// CLOSE MENU WHEN A LINK IS CLICKED
const navLinks = document.querySelectorAll("#navigation a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navigation.classList.remove("active");
    });
});

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// WELCOME MESSAGE
console.log("Welcome to Clifford Mtume Omulama's ICT E-Portfolio!");
