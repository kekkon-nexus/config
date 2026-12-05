import { defineConfig } from "oxlint";

import nodeBase from "#/oxlint/base/node";

const config = defineConfig({
	extends: [nodeBase],
	env: {
		node: true,
	},
	plugins: ["node"],
} as const);

export default config;
