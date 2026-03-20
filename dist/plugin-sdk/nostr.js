import "../logger-DuCGUzrw.js";
import "../paths--dpZs6PJ.js";
import "../theme-CWrxY1-_.js";
import "../globals-CaOBH8qO.js";
import "../subsystem-BZjCymz3.js";
import "../ansi-cwY8Vrne.js";
import "../utils-D-Q_XXg8.js";
import "../links-9HA8DunK.js";
import { t as DEFAULT_ACCOUNT_ID } from "../account-id-F_TV6lw9.js";
import "../boundary-path-C6aAhZ_Z.js";
import "../logger-Cj1gW39n.js";
import "../exec-CoZBGadA.js";
import "../registry-BitUbTFd.js";
import "../ip-CWtG939A.js";
import { m as MarkdownConfigSchema } from "../zod-schema.core-CQKQOcOo.js";
import "../path-alias-guards-CyuAsiTz.js";
import { s as isBlockedHostnameOrIp } from "../ssrf-Bw2hQgW9.js";
import "../fs-safe-D5HbUT6s.js";
import "../runtime-Cwfzm34H.js";
import "../registry-B0aJSGU2.js";
import { n as formatPairingApproveHint } from "../helpers-Cl-jZqW1.js";
import { d as mapAllowFromEntries } from "../channel-config-helpers-BcYitvyT.js";
import { t as emptyPluginConfigSchema } from "../config-schema-DIDk618p.js";
import { r as buildChannelConfigSchema } from "../config-schema-DPYhEs-I.js";
import { c as requestBodyErrorToText, o as readJsonBodyWithLimit } from "../http-body-DwUpTdbT.js";
import { c as createDefaultChannelRuntimeState, s as collectStatusIssuesFromLastError } from "../status-helpers-BvjEVjnw.js";
import "../setup-binary-CZBZCE0h.js";
import "../signal-cli-install-CwZpJcHw.js";
import "../setup-wizard-proxy-BrBY0P6e.js";
import "../setup-BcXshwwY.js";
import { t as createOptionalChannelSetupSurface } from "../channel-setup-BDURJGYP.js";
import { a as createFixedWindowRateLimiter } from "../webhook-memory-guards-DwPeGCgW.js";
//#region src/plugin-sdk/nostr.ts
const nostrSetup = createOptionalChannelSetupSurface({
	channel: "nostr",
	label: "Nostr",
	npmSpec: "@openclaw/nostr",
	docsPath: "/channels/nostr"
});
const nostrSetupAdapter = nostrSetup.setupAdapter;
const nostrSetupWizard = nostrSetup.setupWizard;
//#endregion
export { DEFAULT_ACCOUNT_ID, MarkdownConfigSchema, buildChannelConfigSchema, collectStatusIssuesFromLastError, createDefaultChannelRuntimeState, createFixedWindowRateLimiter, emptyPluginConfigSchema, formatPairingApproveHint, isBlockedHostnameOrIp, mapAllowFromEntries, nostrSetupAdapter, nostrSetupWizard, readJsonBodyWithLimit, requestBodyErrorToText };
