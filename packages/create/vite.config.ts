import { defineConfig } from "vite-plus";

export default defineConfig({
	pack: {
		entry: ["src/**/*.ts", "!src/**/*.test.ts"],

		unbundle: true,
		fixedExtension: false,

		dts: { generator: "tsrs" },
		sourcemap: true,
	},
});
