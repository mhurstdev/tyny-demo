import type { Route } from './+types/route';

import { Outlet } from 'react-router';

export async function loader({}: Route.LoaderArgs) {}

export default function ({}: Route.ComponentProps) {
	return <Outlet />;
}
