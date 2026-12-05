import { defineConfig } from "oxlint";

import vitestBase from "#/oxlint/base/vitest";

const config = defineConfig({
	extends: [vitestBase],
	plugins: ["vitest"],

	rules: {
		"vitest/consistent-test-it": ["warn", { fn: "it", withinDescribe: "it" }],
		"vitest/no-commented-out-tests": "warn",
		"vitest/no-unneeded-async-expect-function": "warn",
		"vitest/prefer-called-exactly-once-with": "warn",
	},
} as const);

export default config;
