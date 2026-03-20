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
import { o as isSecretRef } from "../types.secrets-CV05Fs_3.js";
import { r as GoogleChatConfigSchema } from "../zod-schema.providers-core-2lxCj4wN.js";
import { r as getChatChannelMeta } from "../registry-BitUbTFd.js";
import "../ip-CWtG939A.js";
import "../zod-schema.agent-runtime-DCICp_mJ.js";
import "../zod-schema.core-CQKQOcOo.js";
import "../file-lock-BCRwTnvL.js";
import "../path-alias-guards-CyuAsiTz.js";
import "../ssrf-Bw2hQgW9.js";
import "../fs-safe-D5HbUT6s.js";
import "../mime-D3VVI6le.js";
import "../image-ops-GxdLpN-A.js";
import "../runtime-Cwfzm34H.js";
import "../registry-B0aJSGU2.js";
import "../plugins-B_Xgtsj0.js";
import { o as resolveDmGroupAccessWithLists } from "../dm-policy-shared-BD1gQh31.js";
import { n as deleteAccountFromConfigSection, r as setAccountEnabledInConfigSection } from "../config-helpers-MnAIpF3W.js";
import { i as resolveDefaultGroupPolicy, r as resolveAllowlistProviderRuntimeGroupPolicy, s as warnMissingProviderGroupPolicyFallbackOnce, t as GROUP_POLICY_BLOCKED_LABEL } from "../runtime-group-policy-CWn1ayGo.js";
import { n as formatPairingApproveHint } from "../helpers-Cl-jZqW1.js";
import { t as emptyPluginConfigSchema } from "../config-schema-DIDk618p.js";
import { a as migrateBaseNameToDefaultAccount, n as applySetupAccountConfigPatch, t as applyAccountNameToChannelSection } from "../setup-helpers-nCc7ObGX.js";
import { r as buildChannelConfigSchema } from "../config-schema-DPYhEs-I.js";
import { t as PAIRING_APPROVED_MESSAGE } from "../pairing-message-D3MfNpy1.js";
import { t as createAccountListHelpers } from "../account-helpers-j-8Tm6-e.js";
import { n as resolveChannelGroupRequireMention } from "../channel-policy-DVtaxJzm.js";
import { n as isDangerousNameMatchingEnabled } from "../dangerous-name-matching-DnsTFS5r.js";
import { t as createChannelReplyPipeline } from "../channel-reply-pipeline-BuJis6lO.js";
import { i as createActionGate, l as readNumberParam, p as readStringParam, s as jsonResult, u as readReactionParams } from "../common-O3cPx9qG.js";
import { n as fetchWithSsrFGuard } from "../fetch-guard-D_zfX63V.js";
import "../pairing-store-DB7KlHnU.js";
import "../json-store-CIWWyXst.js";
import { n as missingTargetError } from "../target-errors-DyRtQHaG.js";
import "../http-body-DwUpTdbT.js";
import { n as createChannelPairingController } from "../channel-pairing-D-LKAdT1.js";
import { i as listDirectoryGroupEntriesFromMapKeys, o as listDirectoryUserEntriesFromAllowFrom } from "../directory-config-helpers-B_KNlDlw.js";
import { a as resolveSenderScopedGroupPolicy, t as evaluateGroupRouteAccessForPolicy } from "../group-access-BL_p0BND.js";
import { r as buildComputedAccountStatusSnapshot } from "../status-helpers-BvjEVjnw.js";
import { t as extractToolSend } from "../tool-send-Pjovf7rE.js";
import "../http-registry-5dVZMs4J.js";
import { n as resolveMentionGatingWithBypass } from "../mention-gating-CugiTlvs.js";
import "../setup-binary-CZBZCE0h.js";
import { t as resolveChannelMediaMaxBytes } from "../media-limits-6lsQdAEo.js";
import "../signal-cli-install-CwZpJcHw.js";
import { C as mergeAllowFromEntries, rt as splitSetupEntries, tt as setTopLevelChannelDmPolicyWithAllowFrom, u as addWildcardAllowFrom } from "../setup-wizard-proxy-BrBY0P6e.js";
import "../setup-BcXshwwY.js";
import { t as createOptionalChannelSetupSurface } from "../channel-setup-BDURJGYP.js";
import { r as runPassiveAccountLifecycle, t as createAccountStatusSink } from "../channel-lifecycle-DhQWCoUA.js";
import "../webhook-memory-guards-DwPeGCgW.js";
import { a as resolveWebhookTargetWithAuthOrReject, c as withResolvedWebhookRequestPipeline, f as beginWebhookRequestPipelineOrReject, h as readJsonWebhookBodyOrReject, n as registerWebhookTargetWithPluginRoute, p as createWebhookInFlightLimiter, s as resolveWebhookTargets } from "../webhook-ingress-DSCKxbXa.js";
import { n as resolveWebhookPath } from "../webhook-path-Bq7UtWEH.js";
import { t as resolveInboundRouteEnvelopeBuilderWithRuntime } from "../inbound-envelope-CtNJi549.js";
//#region src/plugin-sdk/googlechat.ts
function resolveGoogleChatGroupRequireMention(params) {
	return resolveChannelGroupRequireMention({
		cfg: params.cfg,
		channel: "googlechat",
		groupId: params.groupId,
		accountId: params.accountId
	});
}
const googlechatSetup = createOptionalChannelSetupSurface({
	channel: "googlechat",
	label: "Google Chat",
	npmSpec: "@openclaw/googlechat",
	docsPath: "/channels/googlechat"
});
const googlechatSetupAdapter = googlechatSetup.setupAdapter;
const googlechatSetupWizard = googlechatSetup.setupWizard;
//#endregion
export { DEFAULT_ACCOUNT_ID, GROUP_POLICY_BLOCKED_LABEL, GoogleChatConfigSchema, PAIRING_APPROVED_MESSAGE, addWildcardAllowFrom, applyAccountNameToChannelSection, applySetupAccountConfigPatch, beginWebhookRequestPipelineOrReject, buildChannelConfigSchema, buildComputedAccountStatusSnapshot, createAccountListHelpers, createAccountStatusSink, createActionGate, createChannelPairingController, createChannelReplyPipeline, createWebhookInFlightLimiter, deleteAccountFromConfigSection, emptyPluginConfigSchema, evaluateGroupRouteAccessForPolicy, extractToolSend, fetchWithSsrFGuard, formatDocsLink, formatPairingApproveHint, getChatChannelMeta, googlechatSetupAdapter, googlechatSetupWizard, isDangerousNameMatchingEnabled, isSecretRef, jsonResult, listDirectoryGroupEntriesFromMapKeys, listDirectoryUserEntriesFromAllowFrom, mergeAllowFromEntries, migrateBaseNameToDefaultAccount, missingTargetError, normalizeAccountId, readJsonWebhookBodyOrReject, readNumberParam, readReactionParams, readStringParam, registerWebhookTargetWithPluginRoute, resolveAllowlistProviderRuntimeGroupPolicy, resolveChannelMediaMaxBytes, resolveDefaultGroupPolicy, resolveDmGroupAccessWithLists, resolveGoogleChatGroupRequireMention, resolveInboundRouteEnvelopeBuilderWithRuntime, resolveMentionGatingWithBypass, resolveSenderScopedGroupPolicy, resolveWebhookPath, resolveWebhookTargetWithAuthOrReject, resolveWebhookTargets, runPassiveAccountLifecycle, setAccountEnabledInConfigSection, setTopLevelChannelDmPolicyWithAllowFrom, splitSetupEntries, warnMissingProviderGroupPolicyFallbackOnce, withResolvedWebhookRequestPipeline };
