import type { Route } from './+types/route';

export function meta({}: Route.MetaArgs): Route.MetaDescriptors {
	return [
		{ title: 'React Router - Code Boilerplate' },
		{ name: 'description', content: 'React Router - Code Boilerplate' },
	];
}

export async function loader({}: Route.LoaderArgs) {}

export default function ({}: Route.ComponentProps) {
	return (
		<p>
			This page will not be rendered, it acts as a hand-off to /dashboard
			(central) and /overview (market) respective to the user's role.
		</p>
	);
}
