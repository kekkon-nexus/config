import type { UserConfig } from "@commitlint/types";

const config = {
	extends: ["gitmoji"],
} as const satisfies UserConfig;

export default config;
