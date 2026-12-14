// src/index.js
var e = dance = () => {
	let e = document.querySelector(".has-animation");
	if (e.length === 0) return;
	e.forEach((e) => {
		new IntersectionObserver(t, {
			rootMargin: "0px",
			scrollMargin: "0px",
			threshold: 1
		}).observe(e);
	});
	let t = (e) => {
		e.forEach((e) => {
			if (e.isIntersecting) {
				let t = e.target;
				e.intersectionRatio >= .75 && t.classList.add("animation-active");
			}
		});
	};
};
export { e as default };
