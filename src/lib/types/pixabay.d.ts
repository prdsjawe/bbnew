declare global {
	namespace Pixabay {
		interface Hit {
			id: string;
			previewURL: string;
			previewWidth: number;
			previewHeight: number;
			webformatURL: string;
			webformatWidth: number;
			webformatHeight: number;
			largeImageURL: string;
			imageWidth: number;
			imageHeight: number;
			fullHDURL: string;
			imageURL: string;
			isAiGenerated: boolean;
		}

		interface Store {
			loaded: boolean;
			hits: Hit[];
			page: number;
			per_page: number;
			image_type: 'image' | 'vector' | 'video';
			totalHits: number;
			q: string;
		}

		interface GetRequest {
			key?: string;
			q: string;
			image_type: 'image' | 'vector' | 'video';
			image_type: string;
			safesearch: boolean;
			per_page: number;
			page: number;
		}

		interface GetResponse {
			total: number;
			totalHits: number;
			hits: Hit[];
		}

		interface JustifiedImage {
			id: string;
			previewSrc: string;
			imageSrc: string;
			width: number;
			height: number;
			aspectRatio: number;
		}

		interface JustifiedRow {
			rowHeight: number;
			items: JustifiedImage[];
		}
	}
}

export {};
