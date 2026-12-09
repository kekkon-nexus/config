import { createRequire } from "node:module";

import { describe, expect, it } from "vite-plus/test";

interface Manifest {
	dependencies: Record<string, string>;
	workspaces: { catalog: Record<string, string> };
}

const require = createRequire(import.meta.url);
const root = require("../package.json") as Manifest;
const vitePlus = require("vite-plus/package.json") as Manifest;

const minimum = (range: string) => /^(?:\^|>=|=)?(\S+)/u.exec(range)?.[1];

describe("peers bundled by vite-plus", () => {
	it.each(["oxfmt", "oxlint", "tsrs"])(
		"%s starts at the bundled version",
		(name) => {
			expect(minimum(root.workspaces.catalog[name] ?? "")).toBe(
				minimum(vitePlus.dependencies[name] ?? ""),
			);
		},
	);
});
