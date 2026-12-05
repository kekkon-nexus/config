import { defineConfig } from "oxlint";

import browser from "#/oxlint/browser";
import imp from "#/oxlint/import";
import javascript from "#/oxlint/javascript";
import jsdoc from "#/oxlint/jsdoc";
import node from "#/oxlint/node";
import typescript from "#/oxlint/typescript";
import unicorn from "#/oxlint/unicorn";

const config = defineConfig({
	categories: {
		correctness: "error",
	},

	extends: [javascript, jsdoc, typescript, imp, unicorn, browser, node],
} as const);

export default config;
