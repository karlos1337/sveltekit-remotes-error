import type { PageServerLoad } from "./$types";
import { getUsers } from "$lib/remote-functions/users/users.remote";

export const load: PageServerLoad = async ({ url }) => {
	const page = url.searchParams.get("page");

	const users = await getUsers({ page: page ? Number(page) : undefined });

	return { users };
};
