import type { UserConfig } from "@commitlint/types";

const config = {
	extends: ["@commitlint/config-conventional"],

	defaultIgnores: true,
	formatter: "@commitlint/format",
	helpUrl: "https://conventionalcommits.org",
} as const satisfies UserConfig;

export default config;
