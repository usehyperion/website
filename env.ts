import { defineEnv, string } from "void/env";

export default defineEnv({
	// Raises the GitHub API rate limit from 60 to 5,000 requests an hour.
	GITHUB_TOKEN: string().optional(),
});
