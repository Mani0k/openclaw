import "../redact-BDinS1q9.js";
import "../errors-BxyFnvP3.js";
import { S as resolvePreferredOpenClawTmpDir } from "../logger-DuCGUzrw.js";
import "../paths--dpZs6PJ.js";
import "../theme-CWrxY1-_.js";
import "../globals-CaOBH8qO.js";
import "../subsystem-BZjCymz3.js";
import "../ansi-cwY8Vrne.js";
import "../utils-D-Q_XXg8.js";
import "../links-9HA8DunK.js";
import { n as normalizeAccountId, t as DEFAULT_ACCOUNT_ID } from "../account-id-F_TV6lw9.js";
import "../boundary-path-C6aAhZ_Z.js";
import "../boundary-file-read-C_4eDsgv.js";
import "../logger-Cj1gW39n.js";
import "../exec-CoZBGadA.js";
import "../workspace-BKu1apAZ.js";
import "../agent-scope-hi5padcp.js";
import "../registry-BitUbTFd.js";
import "../ip-CWtG939A.js";
import { o as ToolPolicySchema } from "../zod-schema.agent-runtime-DCICp_mJ.js";
import { m as MarkdownConfigSchema } from "../zod-schema.core-CQKQOcOo.js";
import "../file-lock-BCRwTnvL.js";
import "../path-alias-guards-CyuAsiTz.js";
import "../ssrf-Bw2hQgW9.js";
import "../fs-safe-D5HbUT6s.js";
import "../mime-D3VVI6le.js";
import "../image-ops-GxdLpN-A.js";
import "../runtime-Cwfzm34H.js";
import "../registry-B0aJSGU2.js";
import "../plugins-B_Xgtsj0.js";
import "../dm-policy-shared-BD1gQh31.js";
import { n as deleteAccountFromConfigSection, r as setAccountEnabledInConfigSection } from "../config-helpers-MnAIpF3W.js";
import { a as resolveOpenProviderRuntimeGroupPolicy, i as resolveDefaultGroupPolicy, s as warnMissingProviderGroupPolicyFallbackOnce } from "../runtime-group-policy-CWn1ayGo.js";
import { n as formatPairingApproveHint } from "../helpers-Cl-jZqW1.js";
import "../channel-config-helpers-BcYitvyT.js";
import { i as mergeAllowlist, s as summarizeMapping } from "../resolve-utils-CG4y6gw5.js";
import { t as emptyPluginConfigSchema } from "../config-schema-DIDk618p.js";
import { a as migrateBaseNameToDefaultAccount, n as applySetupAccountConfigPatch, s as patchScopedAccountConfig, t as applyAccountNameToChannelSection } from "../setup-helpers-nCc7ObGX.js";
import { r as buildChannelConfigSchema } from "../config-schema-DPYhEs-I.js";
import { t as createAccountListHelpers } from "../account-helpers-j-8Tm6-e.js";
import { n as isDangerousNameMatchingEnabled } from "../dangerous-name-matching-DnsTFS5r.js";
import { t as createChannelReplyPipeline } from "../channel-reply-pipeline-BuJis6lO.js";
import "../fetch-guard-D_zfX63V.js";
import "../pairing-store-DB7KlHnU.js";
import "../json-store-CIWWyXst.js";
import "../web-media-BNwWVKmk.js";
import { d as resolveOutboundMediaUrls, f as resolveSendableOutboundReplyParts, h as sendPayloadWithChunkedTextAndMedia, i as deliverTextOrMediaReply, l as isNumericTargetId, m as sendMediaWithLeadingCaption } from "../reply-payload-oayimSba.js";
import { n as createChannelPairingController } from "../channel-pairing-D-LKAdT1.js";
import { a as resolveSenderScopedGroupPolicy, t as evaluateGroupRouteAccessForPolicy } from "../group-access-BL_p0BND.js";
import { r as buildChannelSendResult } from "../channel-send-result-s39Ipg-1.js";
import { t as buildBaseAccountStatusSnapshot } from "../status-helpers-BvjEVjnw.js";
import { t as formatAllowFromLowercase } from "../allow-from-DoBojQVl.js";
import { n as resolveMentionGatingWithBypass } from "../mention-gating-CugiTlvs.js";
import "../setup-binary-CZBZCE0h.js";
import "../signal-cli-install-CwZpJcHw.js";
import { C as mergeAllowFromEntries, tt as setTopLevelChannelDmPolicyWithAllowFrom, u as addWildcardAllowFrom } from "../setup-wizard-proxy-BrBY0P6e.js";
import { t as formatResolvedUnresolvedNote } from "../setup-BcXshwwY.js";
import { t as createOptionalChannelSetupSurface } from "../channel-setup-BDURJGYP.js";
import { t as loadOutboundMediaFromUrl } from "../outbound-media-BwRGgwlt.js";
import { i as resolveSenderCommandAuthorization, n as resolveChannelAccountConfigBasePath, t as chunkTextForOutbound } from "../text-chunking-u0NtXLlw.js";
//#region src/plugin-sdk/zalouser.ts
const zalouserSetup = createOptionalChannelSetupSurface({
	channel: "zalouser",
	label: "Zalo Personal",
	npmSpec: "@openclaw/zalouser",
	docsPath: "/channels/zalouser"
});
const zalouserSetupAdapter = zalouserSetup.setupAdapter;
const zalouserSetupWizard = zalouserSetup.setupWizard;
//#endregion
export { DEFAULT_ACCOUNT_ID, MarkdownConfigSchema, ToolPolicySchema, addWildcardAllowFrom, applyAccountNameToChannelSection, applySetupAccountConfigPatch, buildBaseAccountStatusSnapshot, buildChannelConfigSchema, buildChannelSendResult, chunkTextForOutbound, createAccountListHelpers, createChannelPairingController, createChannelReplyPipeline, deleteAccountFromConfigSection, deliverTextOrMediaReply, emptyPluginConfigSchema, evaluateGroupRouteAccessForPolicy, formatAllowFromLowercase, formatPairingApproveHint, formatResolvedUnresolvedNote, isDangerousNameMatchingEnabled, isNumericTargetId, loadOutboundMediaFromUrl, mergeAllowFromEntries, mergeAllowlist, migrateBaseNameToDefaultAccount, normalizeAccountId, patchScopedAccountConfig, resolveChannelAccountConfigBasePath, resolveDefaultGroupPolicy, resolveMentionGatingWithBypass, resolveOpenProviderRuntimeGroupPolicy, resolveOutboundMediaUrls, resolvePreferredOpenClawTmpDir, resolveSendableOutboundReplyParts, resolveSenderCommandAuthorization, resolveSenderScopedGroupPolicy, sendMediaWithLeadingCaption, sendPayloadWithChunkedTextAndMedia, setAccountEnabledInConfigSection, setTopLevelChannelDmPolicyWithAllowFrom, summarizeMapping, warnMissingProviderGroupPolicyFallbackOnce, zalouserSetupAdapter, zalouserSetupWizard };
