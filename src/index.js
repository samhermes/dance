const dance = () => {
    const elements = document.querySelectorAll('.has-animation');

    if (!elements.length) {
        return;
    }

    const intersectionCallback = (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                let element = entry.target;

                element.classList.add('animation-active');
            }
        });
    };

    elements.forEach((element) => {
        const options = {
            rootMargin: "0px",
            scrollMargin: "0px",
            threshold: 0.25,
        };

        const observer = new IntersectionObserver(intersectionCallback, options);

        observer.observe(element);
    });
}