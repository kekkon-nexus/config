import { defineConfig } from "oxlint";

import reactBase from "#/oxlint/base/react";
import reactHooks from "#/oxlint/base/react-hooks";
import reactJsxRuntime from "#/oxlint/base/react-jsx-runtime";
import reactPerf from "#/oxlint/base/react-perf";
import reactRefresh from "#/oxlint/base/react-refresh";
import reactRefreshVite from "#/oxlint/base/react-refresh-vite";

const config = defineConfig({
	extends: [reactBase, reactJsxRuntime, reactHooks, reactRefresh, reactPerf],
	plugins: ["react", "react-perf"],

	rules: {
		"react-perf/jsx-no-new-array-as-prop": "warn",
		"react-perf/jsx-no-new-function-as-prop": "warn",
		"react-perf/jsx-no-new-object-as-prop": "warn",
		"react/display-name": "warn",
		"react/no-unescaped-entities": "warn",
		"react/only-export-components": [
			"warn",
			reactRefreshVite.rules["react/only-export-components"][1],
		],
		"unicorn/filename-case": [
			"warn",
			{
				cases: {
					camelCase: true,
					kebabCase: true,
					pascalCase: true,
				},
			},
		],
	},
} as const);

export default config;
