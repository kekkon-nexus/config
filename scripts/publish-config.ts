import { rename } from "node:fs/promises";

import { argv, file, write } from "bun";

// bun pm pack ignores publishConfig field overrides (oven-sh/bun#19205), so prepack applies them and postpack undoes it
const BACKUP = "package.json.bak";

if (argv[2] === "restore") await rename(BACKUP, "package.json");
else {
	const text = await file("package.json").text();
	await write(BACKUP, text);
	const manifest = JSON.parse(text) as Record<string, unknown> & {
		publishConfig: Record<string, unknown>;
	};
	const { exports, imports, ...publishConfig } = manifest.publishConfig;
	const published = {
		...manifest,
		...(exports === undefined ? {} : { exports }),
		...(imports === undefined ? {} : { imports }),
		publishConfig,
	};
	await write(
		"package.json",
		`${JSON.stringify(published, undefined, "\t")}\n`,
	);
}
