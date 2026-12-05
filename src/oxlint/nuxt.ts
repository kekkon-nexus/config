import { defineConfig } from "oxlint";

import nuxtBase from "#/oxlint/base/nuxt";
import nuxtStylistic from "#/oxlint/base/nuxt-stylistic";
import vue from "#/oxlint/vue";

try {
	import.meta.resolve("@nuxt/eslint-plugin");
} catch (error) {
	throw new Error(
		"@kekkon-nexus/config/oxlint/nuxt needs @nuxt/eslint-plugin, install it as a devDependency",
		{ cause: error },
	);
}

const config = defineConfig({
	extends: [vue, nuxtStylistic, nuxtBase],
	jsPlugins: [
		{
			name: "nuxt",
			specifier: "@nuxt/eslint-plugin",
		},
	],
	globals: {
		$fetch: "readonly",
	},
} as const);

export default config;
