import "../redact-BDinS1q9.js";
import "../errors-BxyFnvP3.js";
import "../unhandled-rejections-CDJ8dOVP.js";
import "../logger-DuCGUzrw.js";
import "../paths--dpZs6PJ.js";
import "../theme-CWrxY1-_.js";
import "../globals-CaOBH8qO.js";
import "../subsystem-BZjCymz3.js";
import "../ansi-cwY8Vrne.js";
import "../utils-D-Q_XXg8.js";
import { t as formatDocsLink } from "../links-9HA8DunK.js";
import { n as normalizeAccountId, t as DEFAULT_ACCOUNT_ID } from "../account-id-F_TV6lw9.js";
import "../boundary-path-C6aAhZ_Z.js";
import "../boundary-file-read-C_4eDsgv.js";
import "../logger-Cj1gW39n.js";
import "../exec-CoZBGadA.js";
import "../workspace-BKu1apAZ.js";
import "../agent-scope-hi5padcp.js";
import "../registry-BitUbTFd.js";
import "../ip-CWtG939A.js";
import "../zod-schema.core-CQKQOcOo.js";
import "../path-alias-guards-CyuAsiTz.js";
import { s as isBlockedHostnameOrIp, t as SsrFBlockedError } from "../ssrf-Bw2hQgW9.js";
import "../fs-safe-D5HbUT6s.js";
import "../runtime-Cwfzm34H.js";
import "../registry-B0aJSGU2.js";
import "../plugins-B_Xgtsj0.js";
import { t as emptyPluginConfigSchema } from "../config-schema-DIDk618p.js";
import { s as patchScopedAccountConfig, t as applyAccountNameToChannelSection } from "../setup-helpers-nCc7ObGX.js";
import { r as buildChannelConfigSchema } from "../config-schema-DPYhEs-I.js";
import { t as createChannelReplyPipeline } from "../channel-reply-pipeline-BuJis6lO.js";
import { n as fetchWithSsrFGuard } from "../fetch-guard-D_zfX63V.js";
import { t as createDedupeCache } from "../dedupe-1BlKwIjQ.js";
import "../logging-CPpMtG_s.js";
import "../setup-binary-CZBZCE0h.js";
import "../signal-cli-install-CwZpJcHw.js";
import "../setup-wizard-proxy-BrBY0P6e.js";
import "../setup-BcXshwwY.js";
import { t as createOptionalChannelSetupSurface } from "../channel-setup-BDURJGYP.js";
import { t as createLoggerBackedRuntime } from "../runtime-CIgFUzLH.js";
//#region src/plugin-sdk/tlon.ts
const tlonSetup = createOptionalChannelSetupSurface({
	channel: "tlon",
	label: "Tlon",
	npmSpec: "@openclaw/tlon",
	docsPath: "/channels/tlon"
});
const tlonSetupAdapter = tlonSetup.setupAdapter;
const tlonSetupWizard = tlonSetup.setupWizard;
//#endregion
export { DEFAULT_ACCOUNT_ID, SsrFBlockedError, applyAccountNameToChannelSection, buildChannelConfigSchema, createChannelReplyPipeline, createDedupeCache, createLoggerBackedRuntime, emptyPluginConfigSchema, fetchWithSsrFGuard, formatDocsLink, isBlockedHostnameOrIp, normalizeAccountId, patchScopedAccountConfig, tlonSetupAdapter, tlonSetupWizard };
