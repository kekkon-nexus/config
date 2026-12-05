import { defineConfig } from "oxlint";

import jestBase from "#/oxlint/base/jest";

const config = defineConfig({
	extends: [jestBase],
	plugins: ["jest"],

	rules: {
		"jest/expect-expect": "error",
		"jest/consistent-test-it": ["warn", { fn: "it", withinDescribe: "it" }],
		"jest/no-alias-methods": "warn",
		"jest/no-deprecated-functions": "warn",
	},
} as const);

export default config;
