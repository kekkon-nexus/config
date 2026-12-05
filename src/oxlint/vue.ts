import { defineConfig } from "oxlint";

import vueBase from "#/oxlint/base/vue";
import vueRecommended from "#/oxlint/base/vue-recommended";
import vueStronglyRecommended from "#/oxlint/base/vue-strongly-recommended";

const config = defineConfig({
	extends: [vueRecommended, vueStronglyRecommended, vueBase],
	plugins: ["vue"],

	rules: {
		"vue/prefer-import-from-vue": "warn",
		"vue/return-in-computed-property": [
			"error",
			{ treatUndefinedAsUnspecified: false },
		],
	},
} as const);

export default config;
