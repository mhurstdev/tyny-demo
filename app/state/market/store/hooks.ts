import type { TMarketStore } from './store';

import * as React from 'react';
import { useStore } from 'zustand';

import { MarketStoreContext } from './provider';

export const useMarketStore = <T>(selector: (store: TMarketStore) => T) => {
	const ctx = React.useContext(MarketStoreContext);
	if (!ctx)
		throw new Error(
			'useMarketStore must be used within a MarketStoreProvider',
		);
	return useStore(ctx, selector);
};

export const useMarketStoreApi = () => {
	const ctx = React.useContext(MarketStoreContext);
	if (!ctx)
		throw new Error(
			'useMarketStoreApi must be used within a MarketStoreProvider',
		);
	return ctx;
};
