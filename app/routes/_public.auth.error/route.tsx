import type { Route } from './+types/route';

export async function loader({}: Route.LoaderArgs) {}

export default function ({}: Route.ComponentProps) {
	return (
		<p>
			This page will render when the app fails to authenticate with Okta.
			This page is public (outside of _protected) so that Okta can direct
			back to a page that won't re-trigger authentication, creating an
			infinite loop.
		</p>
	);
}
