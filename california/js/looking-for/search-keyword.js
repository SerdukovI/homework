const buttonSearch = document.querySelectorAll(".looking-for__item-button");
const inputSearch = document.getElementById("search");

export const enterWordsIntoSearch = () => {
	buttonSearch.forEach((button) => {
		button.addEventListener("click", (event) => {
			const text = event.currentTarget.textContent.trim();
			inputSearch.value = text;
			inputSearch.focus();
		});
	});
};
