import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const response = await fetch('https://api.spacexdata.com/v4/starlink');

	if (!response.ok) {
		throw new Error('Failed to fetch starlink data');
	}

	const starlinkData = await response.json();

	const satellites = starlinkData.filter(
		(s: any) => s.height_km !== null && s.latitude !== null && s.longitude !== null
	);

	return { satellites };
};
