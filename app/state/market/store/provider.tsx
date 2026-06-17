import type { TMarketStoreApi, TMarketStoreInitialState } from './store';

import * as React from 'react';

import { createMarketStore } from './store';

export const MarketStoreContext = React.createContext<TMarketStoreApi | null>(
	null,
);

type TMarketStoreProviderProps = React.PropsWithChildren<{
	initialStoreState: TMarketStoreInitialState;
}>;

export const MarketStoreProvider = ({
	children,
	initialStoreState,
}: TMarketStoreProviderProps) => {
	const [store] = React.useState(() => createMarketStore(initialStoreState));

	return (
		<MarketStoreContext.Provider value={store}>
			{children}
		</MarketStoreContext.Provider>
	);
};
