import type { Route } from './+types/route';

import { Outlet } from 'react-router';

import { marketService } from '~/services/market.server';

import { MarketStoreProvider } from '~/state/market/store/provider';

export async function loader({ params }: Route.LoaderArgs) {
	const { marketName } = params;

	const market = await marketService.getMarketByName(marketName);

	return { market };
}

export default function ({ loaderData }: Route.ComponentProps) {
	const { market } = loaderData;

	const { cells } = market;

	return (
		<MarketStoreProvider initialStoreState={{ cells }}>
			<Outlet />
		</MarketStoreProvider>
	);
}
