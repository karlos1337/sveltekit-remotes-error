import z from "zod";

export const getUsersParams = z.object({
	page: z.number().optional(),
});
