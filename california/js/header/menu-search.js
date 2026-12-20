import { popUp } from "../header/menu-pop-up.js";

const menuForm = document.querySelector(".header__actions-search");
const buttonAction = document.querySelector(".header__actions-button");

export const appearanceOfMenu = () => {
	buttonAction.addEventListener("click", (event) => {
		menuForm.classList.toggle("header__actions-input--invisible");
		popUp.classList.toggle("pop-up--shift");
	});
};
