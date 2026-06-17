import type { Route } from './+types/route';

export async function loader({}: Route.LoaderArgs) {}

export default function ({ params }: Route.ComponentProps) {
	const { primaryMarketName, secondaryMarketName } = params;

	return (
		<p>
			Compare: {primaryMarketName} - {secondaryMarketName}
		</p>
	);
}
