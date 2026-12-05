import { defineConfig } from "oxlint";

import jsdocBase from "#/oxlint/base/jsdoc";

const config = defineConfig({
	extends: [jsdocBase],
	plugins: ["jsdoc"],
});

export default config;
