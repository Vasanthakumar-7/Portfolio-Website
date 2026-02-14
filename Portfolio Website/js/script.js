let menuIcon = document.querySelector("#menu-icon");
let closeIcon = document.querySelector("#close-icon");
let navbar = document.querySelector(".navbar");

// // initially close icon hide
closeIcon.style.display = "none";

// Menu open
menuIcon.onclick = () => {
    navbar.classList.add("active");
    menuIcon.style.display = "none";
    closeIcon.style.display = "block";
};

// Menu close
closeIcon.onclick = () => {
    navbar.classList.remove("active");
    closeIcon.style.display = "none";
    menuIcon.style.display = "block";
};

