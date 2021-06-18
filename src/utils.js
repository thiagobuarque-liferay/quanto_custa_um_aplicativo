export const fadeOutElement = (element) => {
	element.classList.remove("fade_in");
	element.classList.add("fade_out");
	setTimeout(() => {
		element.classList.add("hide_element");
	}, 200);
};
export const fadeInElement = (element) => {
	element.classList.remove("fade_out");
	setTimeout(() => {
		element.classList.remove("hide_element");
		element.classList.add("fade_in");
	}, 50);
};
