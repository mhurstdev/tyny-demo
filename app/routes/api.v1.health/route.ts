import type { Route } from './+types/route';

export async function loader({}: Route.LoaderArgs) {
	return Response.json({ ok: true });
}

export async function action({}: Route.ActionArgs) {
	return Response.json({ ok: false }, { status: 405 });
}
