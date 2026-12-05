import { defineConfig } from "oxlint";

import tailwindBase from "#/oxlint/base/tailwind";

try {
	import.meta.resolve("eslint-plugin-better-tailwindcss");
} catch (error) {
	throw new Error(
		"@kekkon-nexus/config/oxlint/tailwind needs eslint-plugin-better-tailwindcss, install it as a devDependency",
		{ cause: error },
	);
}

const config = defineConfig({
	extends: [tailwindBase],
	jsPlugins: [
		{
			name: "better-tailwindcss",
			specifier: "eslint-plugin-better-tailwindcss",
		},
	],
} as const);

export default config;
