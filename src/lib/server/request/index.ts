import axios, { AxiosError, type AxiosRequestConfig, type AxiosResponse } from 'axios';

export default (baseURL = '', headers: Record<string, any> = {}) => {
	const request = axios.create({
		baseURL,
		headers
	});

	async function get<T>(endpoint: string): Promise<T> {
		try {
			const response: AxiosResponse<T> = await request.get(endpoint);
			return response.data;
		} catch (error) {
			const err = error as AxiosError<T>;
			console.error(err);
			return err.response?.data as T;
		}
	}

	async function post<D, T>(
		endpoint: string,
		data?: D,
		config: AxiosRequestConfig<D> = {}
	): Promise<T> {
		try {
			const response: AxiosResponse<T> = await request.post(endpoint, data, config);
			return response.data;
		} catch (error) {
			const err = error as AxiosError<T>;
			console.error(err);
			return err.response?.data as T;
		}
	}

	return {
		get,
		post
	};
};
