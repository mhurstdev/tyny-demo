import type { LinksFunction } from 'react-router';

import {
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
	data,
	isRouteErrorResponse,
	useLoaderData,
	useRouteError,
} from 'react-router';

import { Axe } from '~/utils/report-accessibility.tsx';

import { Footer } from '~/components/02-molecules/footer/footer.tsx';
import { Header } from '~/components/02-molecules/header/header.tsx';
import { NotFound } from '~/components/04-layouts/404/404.tsx';

import layerStyles from './styles/layers.css?url';
import '~/styles/globals.css';

export const links: LinksFunction = () => [
	{ rel: 'preconnect', href: 'https://fonts.googleapis.com' },
	{
		rel: 'preconnect',
		href: 'https://fonts.gstatic.com',
		crossOrigin: 'anonymous',
	},
	{
		rel: 'stylesheet',
		href: 'https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap',
	},
];

export const loader = async () => {};

export const Structure = ({
	children,
}: {
	children: React.ReactNode;
}): React.ReactNode => (
	<html lang="en">
		<head>
			<meta charSet="utf-8" />
			<meta
				name="viewport"
				content="width=device-width, initial-scale=1"
			/>
			<Meta />
			{process.env.NODE_ENV === 'development' ? (
				<link
					rel="stylesheet"
					href={layerStyles}
					precedence="default"
				/>
			) : null}
			<Links />
		</head>
		<body>
			<Axe />
			{children}
			<ScrollRestoration />
			<Scripts />
		</body>
	</html>
);

export default function Layout(): React.ReactNode {
	return (
		<Structure>
			<Header books={[]} />
			<main id="main" className="flex-1">
				<Outlet />
			</main>
			<Footer />
		</Structure>
	);
}

export function ErrorBoundary(): React.ReactNode {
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
