import "./redact-BDinS1q9.js";
import "./errors-BxyFnvP3.js";
import "./logger-DuCGUzrw.js";
import "./paths--dpZs6PJ.js";
import "./theme-CWrxY1-_.js";
import "./globals-CaOBH8qO.js";
import { t as createSubsystemLogger } from "./subsystem-BZjCymz3.js";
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
import { s as loadConfig } from "./io-BAR9OZB2.js";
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
import { n as resolveBrowserConfig } from "./config-BaF-BJ3y.js";
import "./tailnet-DLvGjbJu.js";
import "./net-CMnOKkRL.js";
import "./credentials-DeiuPov4.js";
import { $ as ensureBrowserControlAuth, b as createBrowserRouteContext, et as resolveBrowserControlAuth, t as registerBrowserRoutes, v as createBrowserRuntimeState, y as stopBrowserRuntime } from "./routes-fVhQJYu_.js";
import "./path-alias-guards-CyuAsiTz.js";
import "./ports-CPddBhg8.js";
import "./ports-lsof--GPZ_QnB.js";
import "./ssrf-Bw2hQgW9.js";
import "./fs-safe-D5HbUT6s.js";
import "./mime-D3VVI6le.js";
import "./image-ops-GxdLpN-A.js";
import { n as installBrowserCommonMiddleware, t as installBrowserAuthMiddleware } from "./server-middleware-c0l9FQLP.js";
import express from "express";
//#region src/browser/server.ts
let state = null;
const logServer = createSubsystemLogger("browser").child("server");
async function startBrowserControlServerFromConfig() {
	if (state) return state;
	const cfg = loadConfig();
	const resolved = resolveBrowserConfig(cfg.browser, cfg);
	if (!resolved.enabled) return null;
	let browserAuth = resolveBrowserControlAuth(cfg);
	let browserAuthBootstrapFailed = false;
	try {
		const ensured = await ensureBrowserControlAuth({ cfg });
		browserAuth = ensured.auth;
		if (ensured.generatedToken) logServer.info("No browser auth configured; generated gateway.auth.token automatically.");
	} catch (err) {
		logServer.warn(`failed to auto-configure browser auth: ${String(err)}`);
		browserAuthBootstrapFailed = true;
	}
	if (browserAuthBootstrapFailed && !browserAuth.token && !browserAuth.password) {
		logServer.error("browser control startup aborted: authentication bootstrap failed and no fallback auth is configured.");
		return null;
	}
	const app = express();
	installBrowserCommonMiddleware(app);
	installBrowserAuthMiddleware(app, browserAuth);
	registerBrowserRoutes(app, createBrowserRouteContext({
		getState: () => state,
		refreshConfigFromDisk: true
	}));
	const port = resolved.controlPort;
	const server = await new Promise((resolve, reject) => {
		const s = app.listen(port, "127.0.0.1", () => resolve(s));
		s.once("error", reject);
	}).catch((err) => {
		logServer.error(`openclaw browser server failed to bind 127.0.0.1:${port}: ${String(err)}`);
		return null;
	});
	if (!server) return null;
	state = await createBrowserRuntimeState({
		server,
		port,
		resolved,
		onWarn: (message) => logServer.warn(message)
	});
	const authMode = browserAuth.token ? "token" : browserAuth.password ? "password" : "off";
	logServer.info(`Browser control listening on http://127.0.0.1:${port}/ (auth=${authMode})`);
	return state;
}
async function stopBrowserControlServer() {
	await stopBrowserRuntime({
		current: state,
		getState: () => state,
		clearState: () => {
			state = null;
		},
		closeServer: true,
		onWarn: (message) => logServer.warn(message)
	});
}
//#endregion
export { startBrowserControlServerFromConfig, stopBrowserControlServer };
