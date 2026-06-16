export const classnames = (...classes: (string | boolean | null | undefined)[]) =>
	classes.filter(Boolean).join(' ').trim().replace(/\s+/g, ' ');

export const loadImage = async (src: string): Promise<HTMLImageElement> => {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.src = src;
		img.onload = () => resolve(img);
		img.onerror = reject;
	});
};
