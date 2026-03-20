import { Bm as promptSecretRefForSetup, Mm as validateAnthropicSetupToken, Om as createProviderApiKeyAuthMethod, Rm as normalizeSecretInputModeInput, Tf as describeImagesWithModel, Vm as resolveSecretInputModeForEnvSelection, Yb as suggestOAuthProfileIdForLegacyDefault, Zb as listProfilesForProvider, ex as upsertAuthProfile, jm as buildTokenProfileId, km as applyAuthProfileConfig, wf as describeImageWithModel } from "../../auth-profiles-BRTv9vL6.js";
import "../../redact-BDinS1q9.js";
import "../../errors-BxyFnvP3.js";
import "../../unhandled-rejections-CDJ8dOVP.js";
import "../../logger-DuCGUzrw.js";
import "../../paths--dpZs6PJ.js";
import "../../theme-CWrxY1-_.js";
import "../../globals-CaOBH8qO.js";
import "../../subsystem-BZjCymz3.js";
import "../../ansi-cwY8Vrne.js";
import "../../boolean-B6zcAynR.js";
import "../../env-D7W5OoPv.js";
import "../../warning-filter-hHA7Rorp.js";
import "../../utils-D-Q_XXg8.js";
import "../../links-9HA8DunK.js";
import { v as CLAUDE_CLI_PROFILE_ID } from "../../models-config.providers.discovery-CfZK2XhO.js";
import "../../model-selection-Doyu5ZuB.js";
import "../../boundary-path-C6aAhZ_Z.js";
import "../../boundary-file-read-C_4eDsgv.js";
import "../../logger-Cj1gW39n.js";
import "../../exec-CoZBGadA.js";
import "../../workspace-BKu1apAZ.js";
import "../../agent-scope-hi5padcp.js";
import "../../io-BAR9OZB2.js";
import "../../host-env-security-BmbbN_hU.js";
import "../../safe-text-BRtokf22.js";
import "../../version-GCXYdDuZ.js";
import "../../env-substitution-CO6gV09M.js";
import "../../config-state-DfZZ5Aop.js";
import "../../includes-Db8Y5P3E.js";
import "../../zod-schema.providers-core-2lxCj4wN.js";
import "../../legacy-web-search-DkVRMAZh.js";
import "../../registry-BitUbTFd.js";
import "../../manifest-registry-DGdlrbxM.js";
import "../../ip-CWtG939A.js";
import { t as parseDurationMs } from "../../parse-duration-C04i62cr.js";
import "../../zod-schema.agent-runtime-DCICp_mJ.js";
import "../../zod-schema.core-CQKQOcOo.js";
import "../../config-_OppHawh.js";
import "../../file-lock-BCRwTnvL.js";
import "../../audit-fs-CPFsITGU.js";
import "../../resolve-BXhAq-2a.js";
import { H as normalizeSecretInput } from "../../web-search-provider-common-auHN_hoZ.js";
import "../../tool-policy-match-gLVeYVey.js";
import "../../config-BaF-BJ3y.js";
import { t as formatCliCommand } from "../../command-format-BGWw_xvQ.js";
import "../../tailnet-DLvGjbJu.js";
import "../../net-CMnOKkRL.js";
import "../../credentials-DeiuPov4.js";
import "../../routes-fVhQJYu_.js";
import "../../frontmatter-CEtBiEB6.js";
import "../../env-overrides-BLJZG6eo.js";
import "../../path-alias-guards-CyuAsiTz.js";
import "../../sandbox-paths-CrRQ3oe5.js";
import "../../skills-CgYdr_E8.js";
import "../../ports-CPddBhg8.js";
import "../../ports-lsof--GPZ_QnB.js";
import "../../ssh-tunnel-BA5VqxzK.js";
import "../../ssrf-Bw2hQgW9.js";
import "../../fs-safe-D5HbUT6s.js";
import "../../mime-D3VVI6le.js";
import "../../image-ops-GxdLpN-A.js";
import "../../server-middleware-c0l9FQLP.js";
import "../../message-channel-CPcKY5yo.js";
import "../../backup-create-BQKg98cq.js";
import "../../resolve-route-CgImx9xe.js";
import "../../runtime-Cwfzm34H.js";
import "../../registry-B0aJSGU2.js";
import "../../plugins-B_Xgtsj0.js";
import "../../config-presence-B6L4OAIv.js";
import "../../paths-DeVMMzdZ.js";
import "../../dm-policy-shared-BD1gQh31.js";
import "../../channel-config-helpers-BcYitvyT.js";
import "../../resolve-utils-CG4y6gw5.js";
import "../../commands-C6V3QCZ2.js";
import "../../config-schema-DPYhEs-I.js";
import "../../channel-plugin-common-Caet_c-Y.js";
import "../../channel-policy-DVtaxJzm.js";
import "../../method-scopes-B6vjJoS7.js";
import "../../routing-CxI46KPm.js";
import "../../identity-file-B-B_BEph.js";
import "../../channel-reply-pipeline-BuJis6lO.js";
import "../../registry-BENldjbS.js";
import "../../kilocode-shared-7aGwXVmM.js";
import { vt as normalizeModelCompat } from "../../provider-models-CtQu0lnx.js";
import "../../provider-model-allowlist-Nj1CQpbi.js";
import "../../text-runtime-BlkXL8on.js";
import { i as definePluginEntry } from "../../core-CkfqhjML.js";
import "../../common-O3cPx9qG.js";
import "../../fetch-guard-D_zfX63V.js";
import "../../call-B_OnL1x-.js";
import "../../command-secret-targets-DsQbAd7V.js";
import "../../pairing-store-DB7KlHnU.js";
import "../../json-store-CIWWyXst.js";
import "../../web-media-BNwWVKmk.js";
import "../../pairing-token-glB_SegE.js";
import "../../internal-hooks-Dl4cFtQW.js";
import "../../hook-runtime-DRxugvUW.js";
import "../../delivery-queue-BN64RzRJ.js";
import "../../send-C8azcw8_.js";
import "../../exec-approvals-BOWx-J1H.js";
import "../../http-body-DwUpTdbT.js";
import "../../secret-file-BNZi3S2B.js";
import "../../logging-CPpMtG_s.js";
import "../../runtime-env-DL2ZknUf.js";
import "../../read-only-account-inspect-qDXIMWtf.js";
import "../../directory-runtime-DCJzDKDq.js";
import "../../diagnostic-DXkWNqYh.js";
import "../../state-paths-CCnh7Syd.js";
import "../../telegram-core-v0VRluxx.js";
import "../../audit-DCwPFLNj.js";
import "../../gateway-runtime-5j85W8Wx.js";
import "../../connection-auth-DPW46xmi.js";
import "../../external-content-PZa6YGDr.js";
import "../../security-runtime-DbOi6Gfa.js";
import "../../with-timeout-B0uxpDRd.js";
import "../../nodes-screen-CxgO6V8-.js";
import "../../system-run-command-eL3UfG17.js";
import "../../history-DJv_zyqe.js";
import "../../channel-summary-BrdCWVDX.js";
import "../../mcp-config-DSCYW_nV.js";
import "../../stagger-BYcgcbfR.js";
import "../../restart-stale-pids-oHLEE1EF.js";
import { a as fetchClaudeUsage } from "../../provider-usage.fetch-DYK1V60V.js";
import "../../accounts-B2GvGkjx.js";
import "../../http-registry-5dVZMs4J.js";
import "../../pairing-labels-H2S8S9NA.js";
import "../../discord-core-DVPlA1Sx.js";
import "../../setup-binary-CZBZCE0h.js";
import "../../media-limits-6lsQdAEo.js";
import "../../process-runtime-DwgRDPeV.js";
import "../../signal-cli-install-CwZpJcHw.js";
import "../../setup-wizard-proxy-BrBY0P6e.js";
import "../../setup-BcXshwwY.js";
import "../../channel-setup-BDURJGYP.js";
import "../../secret-input-schema-DFCpvn-A.js";
import "../../secret-input-PQC1pR9i.js";
import "../../run-command-YrlJT5ms.js";
import "../../runtime-CIgFUzLH.js";
import "../../search-manager-C0odOQUL.js";
import "../../multimodal-iFKcv15b.js";
import "../../memory-search-JdHSdPlH.js";
import "../../query-expansion-PxwOZ5Bi.js";
import "../../cli-utils-uCreAbPp.js";
import "../../help-format-CowDd-ge.js";
import "../../progress-C-ZKUACo.js";
import "../../cli-runtime-BGfXJANA.js";
import "../../provider-usage-CR2csF28.js";
import "../../media-understanding-CJ2oklHC.js";
//#region extensions/anthropic/media-understanding-provider.ts
const anthropicMediaUnderstandingProvider = {
	id: "anthropic",
	capabilities: ["image"],
	describeImage: describeImageWithModel,
	describeImages: describeImagesWithModel
};
//#endregion
//#region extensions/anthropic/index.ts
const PROVIDER_ID = "anthropic";
const DEFAULT_ANTHROPIC_MODEL = "anthropic/claude-sonnet-4-6";
const ANTHROPIC_OPUS_46_MODEL_ID = "claude-opus-4-6";
const ANTHROPIC_OPUS_46_DOT_MODEL_ID = "claude-opus-4.6";
const ANTHROPIC_OPUS_TEMPLATE_MODEL_IDS = ["claude-opus-4-5", "claude-opus-4.5"];
const ANTHROPIC_SONNET_46_MODEL_ID = "claude-sonnet-4-6";
const ANTHROPIC_SONNET_46_DOT_MODEL_ID = "claude-sonnet-4.6";
const ANTHROPIC_SONNET_TEMPLATE_MODEL_IDS = ["claude-sonnet-4-5", "claude-sonnet-4.5"];
const ANTHROPIC_MODERN_MODEL_PREFIXES = [
	"claude-opus-4-6",
	"claude-sonnet-4-6",
	"claude-opus-4-5",
	"claude-sonnet-4-5",
	"claude-haiku-4-5"
];
const ANTHROPIC_OAUTH_ALLOWLIST = [
	"anthropic/claude-sonnet-4-6",
	"anthropic/claude-opus-4-6",
	"anthropic/claude-opus-4-5",
	"anthropic/claude-sonnet-4-5",
	"anthropic/claude-haiku-4-5"
];
function cloneFirstTemplateModel(params) {
	const trimmedModelId = params.modelId.trim();
	for (const templateId of [...new Set(params.templateIds)].filter(Boolean)) {
		const template = params.ctx.modelRegistry.find(PROVIDER_ID, templateId);
		if (!template) continue;
		return normalizeModelCompat({
			...template,
			id: trimmedModelId,
			name: trimmedModelId
		});
	}
}
function resolveAnthropic46ForwardCompatModel(params) {
	const trimmedModelId = params.ctx.modelId.trim();
	const lower = trimmedModelId.toLowerCase();
	if (!(lower === params.dashModelId || lower === params.dotModelId || lower.startsWith(`${params.dashModelId}-`) || lower.startsWith(`${params.dotModelId}-`))) return;
	const templateIds = [];
	if (lower.startsWith(params.dashModelId)) templateIds.push(lower.replace(params.dashModelId, params.dashTemplateId));
	if (lower.startsWith(params.dotModelId)) templateIds.push(lower.replace(params.dotModelId, params.dotTemplateId));
	templateIds.push(...params.fallbackTemplateIds);
	return cloneFirstTemplateModel({
		modelId: trimmedModelId,
		templateIds,
		ctx: params.ctx
	});
}
function resolveAnthropicForwardCompatModel(ctx) {
	return resolveAnthropic46ForwardCompatModel({
		ctx,
		dashModelId: ANTHROPIC_OPUS_46_MODEL_ID,
		dotModelId: ANTHROPIC_OPUS_46_DOT_MODEL_ID,
		dashTemplateId: "claude-opus-4-5",
		dotTemplateId: "claude-opus-4.5",
		fallbackTemplateIds: ANTHROPIC_OPUS_TEMPLATE_MODEL_IDS
	}) ?? resolveAnthropic46ForwardCompatModel({
		ctx,
		dashModelId: ANTHROPIC_SONNET_46_MODEL_ID,
		dotModelId: ANTHROPIC_SONNET_46_DOT_MODEL_ID,
		dashTemplateId: "claude-sonnet-4-5",
		dotTemplateId: "claude-sonnet-4.5",
		fallbackTemplateIds: ANTHROPIC_SONNET_TEMPLATE_MODEL_IDS
	});
}
function matchesAnthropicModernModel(modelId) {
	const lower = modelId.trim().toLowerCase();
	return ANTHROPIC_MODERN_MODEL_PREFIXES.some((prefix) => lower.startsWith(prefix));
}
function buildAnthropicAuthDoctorHint(params) {
	const legacyProfileId = params.profileId ?? "anthropic:default";
	const suggested = suggestOAuthProfileIdForLegacyDefault({
		cfg: params.config,
		store: params.store,
		provider: PROVIDER_ID,
		legacyProfileId
	});
	if (!suggested || suggested === legacyProfileId) return "";
	const storeOauthProfiles = listProfilesForProvider(params.store, PROVIDER_ID).filter((id) => params.store.profiles[id]?.type === "oauth").join(", ");
	const cfgMode = params.config?.auth?.profiles?.[legacyProfileId]?.mode;
	const cfgProvider = params.config?.auth?.profiles?.[legacyProfileId]?.provider;
	return [
		"Doctor hint (for GitHub issue):",
		`- provider: ${PROVIDER_ID}`,
		`- config: ${legacyProfileId}${cfgProvider || cfgMode ? ` (provider=${cfgProvider ?? "?"}, mode=${cfgMode ?? "?"})` : ""}`,
		`- auth store oauth profiles: ${storeOauthProfiles || "(none)"}`,
		`- suggested profile: ${suggested}`,
		`Fix: run "${formatCliCommand("openclaw doctor --yes")}"`
	].join("\n");
}
async function runAnthropicSetupToken(ctx) {
	await ctx.prompter.note(["Run `claude setup-token` in your terminal.", "Then paste the generated token below."].join("\n"), "Anthropic setup-token");
	const requestedSecretInputMode = normalizeSecretInputModeInput(ctx.secretInputMode);
	const selectedMode = ctx.allowSecretRefPrompt ? await resolveSecretInputModeForEnvSelection({
		prompter: ctx.prompter,
		explicitMode: requestedSecretInputMode,
		copy: {
			modeMessage: "How do you want to provide this setup token?",
			plaintextLabel: "Paste setup token now",
			plaintextHint: "Stores the token directly in the auth profile"
		}
	}) : "plaintext";
	let token = "";
	let tokenRef;
	if (selectedMode === "ref") {
		const resolved = await promptSecretRefForSetup({
			provider: "anthropic-setup-token",
			config: ctx.config,
			prompter: ctx.prompter,
			preferredEnvVar: "ANTHROPIC_SETUP_TOKEN",
			copy: {
				sourceMessage: "Where is this Anthropic setup token stored?",
				envVarPlaceholder: "ANTHROPIC_SETUP_TOKEN"
			}
		});
		token = resolved.resolvedValue.trim();
		tokenRef = resolved.ref;
	} else {
		const tokenRaw = await ctx.prompter.text({
			message: "Paste Anthropic setup-token",
			validate: (value) => validateAnthropicSetupToken(String(value ?? ""))
		});
		token = String(tokenRaw ?? "").trim();
	}
	const tokenError = validateAnthropicSetupToken(token);
	if (tokenError) throw new Error(tokenError);
	const profileNameRaw = await ctx.prompter.text({
		message: "Token name (blank = default)",
		placeholder: "default"
	});
	return { profiles: [{
		profileId: buildTokenProfileId({
			provider: PROVIDER_ID,
			name: String(profileNameRaw ?? "")
		}),
		credential: {
			type: "token",
			provider: PROVIDER_ID,
			token,
			...tokenRef ? { tokenRef } : {}
		}
	}] };
}
async function runAnthropicSetupTokenNonInteractive(ctx) {
	const provider = ctx.opts.tokenProvider?.trim().toLowerCase();
	if (!provider) {
		ctx.runtime.error("Missing --token-provider for --auth-choice token.");
		ctx.runtime.exit(1);
		return null;
	}
	if (provider !== PROVIDER_ID) {
		ctx.runtime.error("Only --token-provider anthropic is supported for --auth-choice token.");
		ctx.runtime.exit(1);
		return null;
	}
	const token = normalizeSecretInput(ctx.opts.token);
	if (!token) {
		ctx.runtime.error("Missing --token for --auth-choice token.");
		ctx.runtime.exit(1);
		return null;
	}
	const tokenError = validateAnthropicSetupToken(token);
	if (tokenError) {
		ctx.runtime.error(tokenError);
		ctx.runtime.exit(1);
		return null;
	}
	let expires;
	const expiresInRaw = ctx.opts.tokenExpiresIn?.trim();
	if (expiresInRaw) try {
		expires = Date.now() + parseDurationMs(expiresInRaw, { defaultUnit: "d" });
	} catch (err) {
		ctx.runtime.error(`Invalid --token-expires-in: ${String(err)}`);
		ctx.runtime.exit(1);
		return null;
	}
	const profileId = ctx.opts.tokenProfileId?.trim() || buildTokenProfileId({
		provider: PROVIDER_ID,
		name: ""
	});
	upsertAuthProfile({
		profileId,
		agentDir: ctx.agentDir,
		credential: {
			type: "token",
			provider: PROVIDER_ID,
			token,
			...expires ? { expires } : {}
		}
	});
	return applyAuthProfileConfig(ctx.config, {
		profileId,
		provider: PROVIDER_ID,
		mode: "token"
	});
}
var anthropic_default = definePluginEntry({
	id: PROVIDER_ID,
	name: "Anthropic Provider",
	description: "Bundled Anthropic provider plugin",
	register(api) {
		api.registerProvider({
			id: PROVIDER_ID,
			label: "Anthropic",
			docsPath: "/providers/models",
			envVars: ["ANTHROPIC_OAUTH_TOKEN", "ANTHROPIC_API_KEY"],
			deprecatedProfileIds: [CLAUDE_CLI_PROFILE_ID],
			auth: [{
				id: "setup-token",
				label: "setup-token (claude)",
				hint: "Paste a setup-token from `claude setup-token`",
				kind: "token",
				wizard: {
					choiceId: "token",
					choiceLabel: "Anthropic token (paste setup-token)",
					choiceHint: "Run `claude setup-token` elsewhere, then paste the token here",
					groupId: "anthropic",
					groupLabel: "Anthropic",
					groupHint: "setup-token + API key",
					modelAllowlist: {
						allowedKeys: [...ANTHROPIC_OAUTH_ALLOWLIST],
						initialSelections: ["anthropic/claude-sonnet-4-6"],
						message: "Anthropic OAuth models"
					}
				},
				run: async (ctx) => await runAnthropicSetupToken(ctx),
				runNonInteractive: async (ctx) => await runAnthropicSetupTokenNonInteractive({
					config: ctx.config,
					opts: ctx.opts,
					runtime: ctx.runtime,
					agentDir: ctx.agentDir
				})
			}, createProviderApiKeyAuthMethod({
				providerId: PROVIDER_ID,
				methodId: "api-key",
				label: "Anthropic API key",
				hint: "Direct Anthropic API key",
				optionKey: "anthropicApiKey",
				flagName: "--anthropic-api-key",
				envVar: "ANTHROPIC_API_KEY",
				promptMessage: "Enter Anthropic API key",
				defaultModel: DEFAULT_ANTHROPIC_MODEL,
				expectedProviders: ["anthropic"],
				wizard: {
					choiceId: "apiKey",
					choiceLabel: "Anthropic API key",
					groupId: "anthropic",
					groupLabel: "Anthropic",
					groupHint: "setup-token + API key"
				}
			})],
			resolveDynamicModel: (ctx) => resolveAnthropicForwardCompatModel(ctx),
			capabilities: {
				providerFamily: "anthropic",
				dropThinkingBlockModelHints: ["claude"]
			},
			isModernModelRef: ({ modelId }) => matchesAnthropicModernModel(modelId),
			resolveDefaultThinkingLevel: ({ modelId }) => matchesAnthropicModernModel(modelId) && (modelId.toLowerCase().startsWith(ANTHROPIC_OPUS_46_MODEL_ID) || modelId.toLowerCase().startsWith(ANTHROPIC_OPUS_46_DOT_MODEL_ID) || modelId.toLowerCase().startsWith(ANTHROPIC_SONNET_46_MODEL_ID) || modelId.toLowerCase().startsWith(ANTHROPIC_SONNET_46_DOT_MODEL_ID)) ? "adaptive" : void 0,
			resolveUsageAuth: async (ctx) => await ctx.resolveOAuthToken(),
			fetchUsageSnapshot: async (ctx) => await fetchClaudeUsage(ctx.token, ctx.timeoutMs, ctx.fetchFn),
			isCacheTtlEligible: () => true,
			buildAuthDoctorHint: (ctx) => buildAnthropicAuthDoctorHint({
				config: ctx.config,
				store: ctx.store,
				profileId: ctx.profileId
			})
		});
		api.registerMediaUnderstandingProvider(anthropicMediaUnderstandingProvider);
	}
});
//#endregion
export { anthropic_default as default };
