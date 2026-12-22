import { productList } from "./products-list.js";

const sectionCards = document.querySelector(".section__cards");
const buttonSort = document.querySelectorAll(
	".section-collection__button[data-category]",
);

const createCard = (product) => {
	const article = document.createElement("article");
	article.classList.add("section__article-card");
	article.dataset.category = product.category;
	article.innerHTML = `
    <div class="article-card__image-wrapper article-card__image-wrapper--bg">
		<picture>
			<source
				srcset="${product.pictures}"
				type="image/webp"
			/>
			<img
				src="${product.pictures}"
				class="article-card__img"
				alt="${product.name}"
				width="247"
				height="214"
				loading="lazy"
			/>
		</picture>
	</div>
	<div class="article-card__content section__article-card-content">
		<p class="section__description" lang="en">${product.types}</p>
		<h3 class="article-card__title">${product.name}</h3>
		<p class="article-card__text article-card__text--bestsellers">
			${product.description}
		</p>
		<span
			class="article-card__particle-card__price--mt-accent article-card__price--bestsellers"
			>$ ${product.price} USD</span
		>
	</div>
	<button class="section__article-cards-button" lang="en">
		View product
	</button>
    `;
	return article;
};

export const renderCard = (product) => {
	sectionCards.innerHTML = "";
	product.forEach((element) => {
		const sectionCard = createCard(element);
		sectionCards.append(sectionCard);
	});
};

buttonSort.forEach((button) => {
	button.addEventListener("click", () => {
		const category = button.dataset.category;

		if (category === "all") {
			renderCard(productList);
		} else {
			const filterProducts = productList.filter((product) => {
				return product.category === category;
			});

			renderCard(filterProducts);
		}
	});
});

renderCard(productList);
