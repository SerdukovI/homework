import BurgerMenu from "./burger.js";
import { bannerSlider } from "./banner-slider.js";
import { activeSolutions } from "./header/menu-pop-up.js";
import { enterWordsIntoSearch } from "./looking-for/search-keyword.js";
import { appearanceOfMenu } from "./header/menu-search.js";
import { renderCard } from "./bestsellers/bestsellers-sort.js";
import { productList } from "./bestsellers/products-list.js";

try {
	new BurgerMenu({
		BURGER: "burger",
		BURGER_OPEN: "burger--open",
		HEADER_MENU: "header__menu",
		HEADER_MENU_OPEN: "header__menu--open",
		lABEL: {
			OPEN: "Открыть меню",
			CLOSE: "Закрыть меню",
		},
		PAGE_BODY: "page__body",
		PAGE_BODY_NO_SCROLL: "page__body--no-scroll",
		MENU_LINK: "menu__link",
		BREAKPOINT: 768,
		MAIN: "main",
	});
	bannerSlider();
	activeSolutions();
	enterWordsIntoSearch();
	appearanceOfMenu();
	renderCard(productList);
} catch (error) {
	console.error(error);
}
