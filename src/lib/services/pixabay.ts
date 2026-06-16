import createService from '$lib/utils/request';

const request = createService('/api/v1', {});

export default {
	async get(payload: Pixabay.GetRequest): Promise<Pixabay.GetResponse> {
		payload.key = '8544124-80cad9251b009e871eb67cc67';
		const query = new URLSearchParams(Object.entries(payload));
		return request.get(`/pixabay?${query.toString()}`);
	}
};
