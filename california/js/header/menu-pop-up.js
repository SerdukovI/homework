const menuBtn = document.querySelector(".menu__btn");
export const popUp = document.querySelector(".pop-up");
const menuItemSvg = document.querySelector(".menu__item-svg");

export const activeSolutions = () => {
	menuBtn.addEventListener("click", (event) => {
		popUp.classList.toggle("pop-up--invisible");
		menuItemSvg.classList.toggle("menu__item-svg--active");
		event.stopPropagation();
	});
};
