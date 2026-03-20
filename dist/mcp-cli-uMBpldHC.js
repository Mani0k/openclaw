import "./logger-DuCGUzrw.js";
import "./paths--dpZs6PJ.js";
import "./theme-CWrxY1-_.js";
import "./globals-CaOBH8qO.js";
import { m as defaultRuntime } from "./subsystem-BZjCymz3.js";
import "./ansi-cwY8Vrne.js";
import "./boolean-B6zcAynR.js";
import "./env-D7W5OoPv.js";
import "./utils-D-Q_XXg8.js";
import "./model-selection-Doyu5ZuB.js";
import "./boundary-path-C6aAhZ_Z.js";
import "./boundary-file-read-C_4eDsgv.js";
import "./logger-Cj1gW39n.js";
import "./exec-CoZBGadA.js";
import "./workspace-BKu1apAZ.js";
import "./agent-scope-hi5padcp.js";
import "./io-BAR9OZB2.js";
import "./host-env-security-BmbbN_hU.js";
import "./safe-text-BRtokf22.js";
import "./version-GCXYdDuZ.js";
import "./env-substitution-CO6gV09M.js";
import "./config-state-DfZZ5Aop.js";
import "./includes-Db8Y5P3E.js";
import "./zod-schema.providers-core-2lxCj4wN.js";
import "./legacy-web-search-DkVRMAZh.js";
import "./registry-BitUbTFd.js";
import "./manifest-registry-DGdlrbxM.js";
import "./ip-CWtG939A.js";
import "./zod-schema.agent-runtime-DCICp_mJ.js";
import "./zod-schema.core-CQKQOcOo.js";
import { a as parseConfigValue, i as unsetConfiguredMcpServer, r as setConfiguredMcpServer, t as listConfiguredMcpServers } from "./mcp-config-DSCYW_nV.js";
//#region src/cli/mcp-cli.ts
function fail(message) {
	defaultRuntime.error(message);
	defaultRuntime.exit(1);
	throw new Error(message);
}
function printJson(value) {
	defaultRuntime.log(JSON.stringify(value, null, 2));
}
function registerMcpCli(program) {
	const mcp = program.command("mcp").description("Manage OpenClaw MCP server config");
	mcp.command("list").description("List configured MCP servers").option("--json", "Print JSON").action(async (opts) => {
		const loaded = await listConfiguredMcpServers();
		if (!loaded.ok) fail(loaded.error);
		if (opts.json) {
			printJson(loaded.mcpServers);
			return;
		}
		const names = Object.keys(loaded.mcpServers).toSorted();
		if (names.length === 0) {
			defaultRuntime.log(`No MCP servers configured in ${loaded.path}.`);
			return;
		}
		defaultRuntime.log(`MCP servers (${loaded.path}):`);
		for (const name of names) defaultRuntime.log(`- ${name}`);
	});
	mcp.command("show").description("Show one configured MCP server or the full MCP config").argument("[name]", "MCP server name").option("--json", "Print JSON").action(async (name, opts) => {
		const loaded = await listConfiguredMcpServers();
		if (!loaded.ok) fail(loaded.error);
		const value = name ? loaded.mcpServers[name] : loaded.mcpServers;
		if (name && !value) fail(`No MCP server named "${name}" in ${loaded.path}.`);
		if (opts.json) {
			printJson(value ?? {});
			return;
		}
		if (name) defaultRuntime.log(`MCP server "${name}" (${loaded.path}):`);
		else defaultRuntime.log(`MCP servers (${loaded.path}):`);
		printJson(value ?? {});
	});
	mcp.command("set").description("Set one configured MCP server from a JSON object").argument("<name>", "MCP server name").argument("<value>", "JSON object, for example {\"command\":\"uvx\",\"args\":[\"context7-mcp\"]}").action(async (name, rawValue) => {
		const parsed = parseConfigValue(rawValue);
		if (parsed.error) fail(parsed.error);
		const result = await setConfiguredMcpServer({
			name,
			server: parsed.value
		});
		if (!result.ok) fail(result.error);
		defaultRuntime.log(`Saved MCP server "${name}" to ${result.path}.`);
	});
	mcp.command("unset").description("Remove one configured MCP server").argument("<name>", "MCP server name").action(async (name) => {
		const result = await unsetConfiguredMcpServer({ name });
		if (!result.ok) fail(result.error);
		if (!result.removed) fail(`No MCP server named "${name}" in ${result.path}.`);
		defaultRuntime.log(`Removed MCP server "${name}" from ${result.path}.`);
	});
}
//#endregion
export { registerMcpCli };
