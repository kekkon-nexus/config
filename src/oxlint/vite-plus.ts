import { defineConfig } from "oxlint";

import vitest from "#/oxlint/vitest";

const config = defineConfig({
	extends: [vitest],
	jsPlugins: [
		{
			name: "vite-plus",
			specifier: "vite-plus/oxlint-plugin",
		},
	],

	rules: {
		"vite-plus/prefer-vite-plus-imports": "error",
	},
} as const);

export default config;
