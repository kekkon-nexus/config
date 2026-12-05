import { defineConfig } from "oxlint";

import jsxA11yBase from "#/oxlint/base/jsx-a11y";

const config = defineConfig({
	extends: [jsxA11yBase],
	env: {
		browser: true,
	},
	plugins: ["jsx-a11y"],
} as const);

export default config;
