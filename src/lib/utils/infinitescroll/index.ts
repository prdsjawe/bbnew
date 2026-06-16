export default (root: HTMLElement, sentinel: HTMLElement, cb: (...args: any[]) => any) => {
	const handleIntersect = (entries: IntersectionObserverEntry[]) => {
		for (const entry of entries) {
			if (entry.isIntersecting) {
				cb();
			}
		}
	};

	const observer = new IntersectionObserver(handleIntersect, {
		root: null,
		rootMargin: '2px',
		threshold: 0
	});

	return {
		observe: () => observer.observe(sentinel),
		disconnect: () => {
			observer.unobserve(sentinel);
			observer.disconnect();
		}
	};
};
