import "./logger-DuCGUzrw.js";
import "./paths--dpZs6PJ.js";
import { r as theme } from "./theme-CWrxY1-_.js";
import { t as danger } from "./globals-CaOBH8qO.js";
import { m as defaultRuntime } from "./subsystem-BZjCymz3.js";
import "./ansi-cwY8Vrne.js";
import "./boolean-B6zcAynR.js";
import "./env-D7W5OoPv.js";
import "./utils-D-Q_XXg8.js";
import { t as formatDocsLink } from "./links-9HA8DunK.js";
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
import "./config-_OppHawh.js";
import "./audit-fs-CPFsITGU.js";
import "./resolve-BXhAq-2a.js";
import "./tailnet-DLvGjbJu.js";
import "./net-CMnOKkRL.js";
import "./credentials-DeiuPov4.js";
import "./message-channel-CPcKY5yo.js";
import "./method-scopes-B6vjJoS7.js";
import "./call-B_OnL1x-.js";
import "./progress-C-ZKUACo.js";
import { n as callGatewayFromCli, t as addGatewayClientOptions } from "./gateway-rpc-DT-EDlly.js";
//#region src/cli/system-cli.ts
const normalizeWakeMode = (raw) => {
	const mode = typeof raw === "string" ? raw.trim() : "";
	if (!mode) return "next-heartbeat";
	if (mode === "now" || mode === "next-heartbeat") return mode;
	throw new Error("--mode must be now or next-heartbeat");
};
async function runSystemGatewayCommand(opts, action, successText) {
	try {
		const result = await action();
		if (opts.json || successText === void 0) defaultRuntime.log(JSON.stringify(result, null, 2));
		else defaultRuntime.log(successText);
	} catch (err) {
		defaultRuntime.error(danger(String(err)));
		defaultRuntime.exit(1);
	}
}
function registerSystemCli(program) {
	const system = program.command("system").description("System tools (events, heartbeat, presence)").addHelpText("after", () => `\n${theme.muted("Docs:")} ${formatDocsLink("/cli/system", "docs.openclaw.ai/cli/system")}\n`);
	addGatewayClientOptions(system.command("event").description("Enqueue a system event and optionally trigger a heartbeat").requiredOption("--text <text>", "System event text").option("--mode <mode>", "Wake mode (now|next-heartbeat)", "next-heartbeat").option("--json", "Output JSON", false)).action(async (opts) => {
		await runSystemGatewayCommand(opts, async () => {
			const text = typeof opts.text === "string" ? opts.text.trim() : "";
			if (!text) throw new Error("--text is required");
			return await callGatewayFromCli("wake", opts, {
				mode: normalizeWakeMode(opts.mode),
				text
			}, { expectFinal: false });
		}, "ok");
	});
	const heartbeat = system.command("heartbeat").description("Heartbeat controls");
	addGatewayClientOptions(heartbeat.command("last").description("Show the last heartbeat event").option("--json", "Output JSON", false)).action(async (opts) => {
		await runSystemGatewayCommand(opts, async () => {
			return await callGatewayFromCli("last-heartbeat", opts, void 0, { expectFinal: false });
		});
	});
	addGatewayClientOptions(heartbeat.command("enable").description("Enable heartbeats").option("--json", "Output JSON", false)).action(async (opts) => {
		await runSystemGatewayCommand(opts, async () => {
			return await callGatewayFromCli("set-heartbeats", opts, { enabled: true }, { expectFinal: false });
		});
	});
	addGatewayClientOptions(heartbeat.command("disable").description("Disable heartbeats").option("--json", "Output JSON", false)).action(async (opts) => {
		await runSystemGatewayCommand(opts, async () => {
			return await callGatewayFromCli("set-heartbeats", opts, { enabled: false }, { expectFinal: false });
		});
	});
	addGatewayClientOptions(system.command("presence").description("List system presence entries").option("--json", "Output JSON", false)).action(async (opts) => {
		await runSystemGatewayCommand(opts, async () => {
			return await callGatewayFromCli("system-presence", opts, void 0, { expectFinal: false });
		});
	});
}
//#endregion
export { registerSystemCli };
