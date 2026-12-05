import { defineConfig } from "oxlint";

import nextBase from "#/oxlint/base/next";
import nextCoreWebVitals from "#/oxlint/base/next-core-web-vitals";
import reactRefreshNext from "#/oxlint/base/react-refresh-next";
import react from "#/oxlint/react";

const config = defineConfig({
	extends: [react, nextBase, nextCoreWebVitals],
	plugins: ["nextjs"],

	rules: {
		"react/only-export-components": [
			"warn",
			reactRefreshNext.rules["react/only-export-components"][1],
		],
	},
} as const);

export default config;
