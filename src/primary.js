import "./styles.css";
import { addHomeContent } from "./home.js";
import { addMenuContent } from "./menu.js";
import { addContactContent } from "./contact.js";

const restaurantContent = document.getElementById("content");

// Buttons
const homeBtn = document.querySelector(".home__btn");
const menuBtn = document.querySelector(".menu__btn");
const contactBtn = document.querySelector(".contact__btn");

console.log("Hello coder");

homeBtn.addEventListener("click", function () {
    restaurantContent.innerHTML = "";
    addHomeContent();
});

menuBtn.addEventListener("click", function () {
    restaurantContent.innerHTML = "";
    addMenuContent();
});
contactBtn.addEventListener("click", function () {
    restaurantContent.innerHTML = "";
    addContactContent();
});

// upon page load, displays home content
addHomeContent();
