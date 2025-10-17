import { query } from "$app/server";
import { getUsersParams } from "./types";

export const getUsers = query(getUsersParams, async ({ page = 0 }) => {
	const users: { name: string }[] = await new Promise((resolve) => {
		setTimeout(() => resolve([{ name: "user-test" }]), 500);
	});

	return { items: users, page };
});
