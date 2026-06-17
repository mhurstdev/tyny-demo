import type { Route } from './+types/route';

import { data, isRouteErrorResponse, useRouteError } from 'react-router';

import { NotFound } from '~/components/04-layouts/404/404';

import { Structure } from '~/root';

export async function loader({}: Route.LoaderArgs) {
	throw data(null, 404);
}

export function ErrorBoundary() {
	const error = useRouteError();

	let status = '500';
	let message = 'Oops!';
	let details = 'An unexpected error occurred.';
	let stack: string | undefined;

	if (isRouteErrorResponse(error)) {
		status = error.status.toString();
		message = error.status === 404 ? 'Page not found' : 'Error';
		details =
			error.status === 404
				? 'The requested page could not be found.'
				: error.statusText || details;
	} else if (import.meta.env.DEV && error && error instanceof Error) {
		details = error.message;
		stack = error.stack;
	}

	return (
		<Structure>
			<NotFound
				status={status}
				details={details}
				message={message}
				stack={stack}
			/>
		</Structure>
	);
}
