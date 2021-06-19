export const fadeOutElement = (element, doNotHideElement) => {
	element.classList.remove("fade_in");
	element.classList.add("fade_out");
	setTimeout(() => {
		if (!doNotHideElement) element.classList.add("hide_element");
	}, 200);
};
export const fadeInElement = (element) => {
	element.classList.remove("fade_out");
	setTimeout(() => {
		element.classList.remove("hide_element");
		element.classList.add("fade_in");
	}, 50);
};

export const currencyFormatter = new Intl.NumberFormat("pt-BR", {
	style: "currency",
	currency: "BRL",
	maximumSignificantDigits: 3,
});
