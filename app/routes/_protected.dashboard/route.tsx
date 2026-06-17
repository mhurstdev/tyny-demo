import type { Route } from './+types/route';

export async function loader({}: Route.LoaderArgs) {}

export default function ({}: Route.ComponentProps) {
	return <p>Dashboard</p>;
}
