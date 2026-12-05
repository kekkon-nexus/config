import { defineConfig } from "oxlint";

import importBase from "#/oxlint/base/import";

const config = defineConfig({
	extends: [importBase],
	plugins: ["import"],

	rules: {
		"import/no-duplicates": ["warn", { preferInline: true }],
		"import/namespace": ["error", { allowComputed: true }],
		"import/no-mutable-exports": "warn",
	},
} as const);

export default config;
