import { json } from '@sveltejs/kit';
import createService from '$lib/server/request';

const API_URL = 'https://pixabay.com/api/';
const API_KEY = '8544124-80cad9251b009e871eb67cc67';

const request = createService('https://pixabay.com', {});

export async function GET({ url }) {
	const payload: Pixabay.GetRequest = {
		q: url.searchParams.get('q') ?? 'background',
		image_type: 'image',
		per_page: 20,
		page: Number(url.searchParams.get('page')) || 1,
		safesearch: true,
		key: API_KEY
	};

	const query = new URLSearchParams(Object.entries(payload));
	const res = await request.get<Pixabay.GetResponse>(`/api?${query.toString()}`);
	return json(res);
}
