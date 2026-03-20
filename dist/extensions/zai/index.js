import { Am as buildApiKeyCredential, Hm as validateApiKeyInput, Lm as normalizeApiKeyInput, Pm as ensureApiKeyFromOptionEnvOrPrompt, Tf as describeImagesWithModel, ex as upsertAuthProfile, km as applyAuthProfileConfig, wf as describeImageWithModel } from "../../auth-profiles-BRTv9vL6.js";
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
import "../../models-config.providers.discovery-CfZK2XhO.js";
import "../../model-selection-Doyu5ZuB.js";
import "../../boundary-path-C6aAhZ_Z.js";
import "../../boundary-file-read-C_4eDsgv.js";
import "../../logger-Cj1gW39n.js";
import "../../exec-CoZBGadA.js";
import "../../workspace-BKu1apAZ.js";
import "../../agent-scope-hi5padcp.js";
import { t as DEFAULT_CONTEXT_TOKENS } from "../../defaults-Ca48AFrC.js";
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
import "../../zod-schema.agent-runtime-DCICp_mJ.js";
import "../../zod-schema.core-CQKQOcOo.js";
import "../../config-_OppHawh.js";
import "../../file-lock-BCRwTnvL.js";
import "../../audit-fs-CPFsITGU.js";
import "../../resolve-BXhAq-2a.js";
import { V as normalizeOptionalSecretInput } from "../../web-search-provider-common-auHN_hoZ.js";
import "../../tool-policy-match-gLVeYVey.js";
import "../../config-BaF-BJ3y.js";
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
import { p as resolveLegacyPiAgentAccessToken, t as fetchZaiUsage } from "../../provider-usage.fetch-DYK1V60V.js";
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
import { c as applyProviderConfigWithModelCatalogPreset } from "../../provider-onboarding-config-aL1W9UU3.js";
import "../../provider-auth-api-key-CrwYjqKg.js";
import "../../provider-onboard-CRs01d1L.js";
import { i as createZaiToolStreamWrapper } from "../../provider-stream-DfUykbdt.js";
import "../../provider-usage-CR2csF28.js";
import "../../media-understanding-CJ2oklHC.js";
import { t as detectZaiEndpoint$1 } from "../../zai-4TYRF9F0.js";
//#region extensions/zai/detect.ts
let detectZaiEndpointImpl = detectZaiEndpoint$1;
async function detectZaiEndpoint(...args) {
	return await detectZaiEndpointImpl(...args);
}
//#endregion
//#region extensions/zai/media-understanding-provider.ts
const zaiMediaUnderstandingProvider = {
	id: "zai",
	capabilities: ["image"],
	describeImage: describeImageWithModel,
	describeImages: describeImagesWithModel
};
//#endregion
//#region extensions/zai/model-definitions.ts
const ZAI_CODING_GLOBAL_BASE_URL = "https://api.z.ai/api/coding/paas/v4";
const ZAI_CODING_CN_BASE_URL = "https://open.bigmodel.cn/api/coding/paas/v4";
const ZAI_GLOBAL_BASE_URL = "https://api.z.ai/api/paas/v4";
const ZAI_CN_BASE_URL = "https://open.bigmodel.cn/api/paas/v4";
const ZAI_DEFAULT_MODEL_ID = "glm-5";
`${ZAI_DEFAULT_MODEL_ID}`;
const ZAI_DEFAULT_COST = {
	input: 0,
	output: 0,
	cacheRead: 0,
	cacheWrite: 0
};
const ZAI_MODEL_CATALOG = {
	"glm-5": {
		name: "GLM-5",
		reasoning: true
	},
	"glm-5-turbo": {
		name: "GLM-5 Turbo",
		reasoning: true
	},
	"glm-4.7": {
		name: "GLM-4.7",
		reasoning: true
	},
	"glm-4.7-flash": {
		name: "GLM-4.7 Flash",
		reasoning: true
	},
	"glm-4.7-flashx": {
		name: "GLM-4.7 FlashX",
		reasoning: true
	}
};
function resolveZaiBaseUrl(endpoint) {
	switch (endpoint) {
		case "coding-cn": return ZAI_CODING_CN_BASE_URL;
		case "global": return ZAI_GLOBAL_BASE_URL;
		case "cn": return ZAI_CN_BASE_URL;
		case "coding-global": return ZAI_CODING_GLOBAL_BASE_URL;
		default: return ZAI_GLOBAL_BASE_URL;
	}
}
function buildZaiModelDefinition(params) {
	const catalog = ZAI_MODEL_CATALOG[params.id];
	return {
		id: params.id,
		name: params.name ?? catalog?.name ?? `GLM ${params.id}`,
		reasoning: params.reasoning ?? catalog?.reasoning ?? true,
		input: ["text"],
		cost: params.cost ?? ZAI_DEFAULT_COST,
		contextWindow: params.contextWindow ?? 204800,
		maxTokens: params.maxTokens ?? 131072
	};
}
//#endregion
//#region extensions/zai/onboard.ts
const ZAI_DEFAULT_MODEL_REF = `zai/${ZAI_DEFAULT_MODEL_ID}`;
const ZAI_DEFAULT_MODELS = [
	buildZaiModelDefinition({ id: "glm-5" }),
	buildZaiModelDefinition({ id: "glm-5-turbo" }),
	buildZaiModelDefinition({ id: "glm-4.7" }),
	buildZaiModelDefinition({ id: "glm-4.7-flash" }),
	buildZaiModelDefinition({ id: "glm-4.7-flashx" })
];
function resolveZaiPresetBaseUrl(cfg, endpoint) {
	const existingProvider = cfg.models?.providers?.zai;
	const existingBaseUrl = typeof existingProvider?.baseUrl === "string" ? existingProvider.baseUrl.trim() : "";
	return endpoint ? resolveZaiBaseUrl(endpoint) : existingBaseUrl || resolveZaiBaseUrl();
}
function applyZaiPreset(cfg, params, primaryModelRef) {
	const modelRef = `zai/${params?.modelId?.trim() || "glm-5"}`;
	return applyProviderConfigWithModelCatalogPreset(cfg, {
		providerId: "zai",
		api: "openai-completions",
		baseUrl: resolveZaiPresetBaseUrl(cfg, params?.endpoint),
		catalogModels: ZAI_DEFAULT_MODELS,
		aliases: [{
			modelRef,
			alias: "GLM"
		}],
		primaryModelRef
	});
}
function applyZaiProviderConfig(cfg, params) {
	return applyZaiPreset(cfg, params);
}
function applyZaiConfig(cfg, params) {
	const modelId = params?.modelId?.trim() || "glm-5";
	return applyZaiPreset(cfg, params, modelId === "glm-5" ? ZAI_DEFAULT_MODEL_REF : `zai/${modelId}`);
}
//#endregion
//#region extensions/zai/index.ts
const PROVIDER_ID = "zai";
const GLM5_MODEL_ID = "glm-5";
const GLM5_TEMPLATE_MODEL_ID = "glm-4.7";
const PROFILE_ID = "zai:default";
function resolveGlm5ForwardCompatModel(ctx) {
	const trimmedModelId = ctx.modelId.trim();
	const lower = trimmedModelId.toLowerCase();
	if (lower !== GLM5_MODEL_ID && !lower.startsWith(`${GLM5_MODEL_ID}-`)) return;
	const template = ctx.modelRegistry.find(PROVIDER_ID, GLM5_TEMPLATE_MODEL_ID);
	if (template) return normalizeModelCompat({
		...template,
		id: trimmedModelId,
		name: trimmedModelId,
		reasoning: true
	});
	return normalizeModelCompat({
		id: trimmedModelId,
		name: trimmedModelId,
		api: "openai-completions",
		provider: PROVIDER_ID,
		reasoning: true,
		input: ["text"],
		cost: {
			input: 0,
			output: 0,
			cacheRead: 0,
			cacheWrite: 0
		},
		contextWindow: DEFAULT_CONTEXT_TOKENS,
		maxTokens: DEFAULT_CONTEXT_TOKENS
	});
}
function resolveZaiDefaultModel(modelIdOverride) {
	return modelIdOverride ? `zai/${modelIdOverride}` : ZAI_DEFAULT_MODEL_REF;
}
async function promptForZaiEndpoint(ctx) {
	return await ctx.prompter.select({
		message: "Select Z.AI endpoint",
		initialValue: "global",
		options: [
			{
				value: "global",
				label: "Global",
				hint: "Z.AI Global (api.z.ai)"
			},
			{
				value: "cn",
				label: "CN",
				hint: "Z.AI CN (open.bigmodel.cn)"
			},
			{
				value: "coding-global",
				label: "Coding-Plan-Global",
				hint: "GLM Coding Plan Global (api.z.ai)"
			},
			{
				value: "coding-cn",
				label: "Coding-Plan-CN",
				hint: "GLM Coding Plan CN (open.bigmodel.cn)"
			}
		]
	});
}
async function runZaiApiKeyAuth(ctx, endpoint) {
	let capturedSecretInput;
	let capturedCredential = false;
	let capturedMode;
	const apiKey = await ensureApiKeyFromOptionEnvOrPrompt({
		token: normalizeOptionalSecretInput(ctx.opts?.zaiApiKey) ?? normalizeOptionalSecretInput(ctx.opts?.token),
		tokenProvider: normalizeOptionalSecretInput(ctx.opts?.zaiApiKey) ? PROVIDER_ID : normalizeOptionalSecretInput(ctx.opts?.tokenProvider),
		secretInputMode: ctx.allowSecretRefPrompt === false ? ctx.secretInputMode ?? "plaintext" : ctx.secretInputMode,
		config: ctx.config,
		expectedProviders: [PROVIDER_ID, "z-ai"],
		provider: PROVIDER_ID,
		envLabel: "ZAI_API_KEY",
		promptMessage: "Enter Z.AI API key",
		normalize: normalizeApiKeyInput,
		validate: validateApiKeyInput,
		prompter: ctx.prompter,
		setCredential: async (key, mode) => {
			capturedSecretInput = key;
			capturedCredential = true;
			capturedMode = mode;
		}
	});
	if (!capturedCredential) throw new Error("Missing Z.AI API key.");
	const credentialInput = capturedSecretInput ?? "";
	const detected = await detectZaiEndpoint({
		apiKey,
		...endpoint ? { endpoint } : {}
	});
	const modelIdOverride = detected?.modelId;
	const nextEndpoint = detected?.endpoint ?? endpoint ?? await promptForZaiEndpoint(ctx);
	return {
		profiles: [{
			profileId: PROFILE_ID,
			credential: buildApiKeyCredential(PROVIDER_ID, credentialInput, void 0, capturedMode ? { secretInputMode: capturedMode } : void 0)
		}],
		configPatch: applyZaiProviderConfig(ctx.config, {
			...nextEndpoint ? { endpoint: nextEndpoint } : {},
			...modelIdOverride ? { modelId: modelIdOverride } : {}
		}),
		defaultModel: resolveZaiDefaultModel(modelIdOverride),
		...detected?.note ? { notes: [detected.note] } : {}
	};
}
async function runZaiApiKeyAuthNonInteractive(ctx, endpoint) {
	const resolved = await ctx.resolveApiKey({
		provider: PROVIDER_ID,
		flagValue: normalizeOptionalSecretInput(ctx.opts.zaiApiKey),
		flagName: "--zai-api-key",
		envVar: "ZAI_API_KEY"
	});
	if (!resolved) return null;
	const detected = await detectZaiEndpoint({
		apiKey: resolved.key,
		...endpoint ? { endpoint } : {}
	});
	const modelIdOverride = detected?.modelId;
	const nextEndpoint = detected?.endpoint ?? endpoint;
	if (resolved.source !== "profile") {
		const credential = ctx.toApiKeyCredential({
			provider: PROVIDER_ID,
			resolved
		});
		if (!credential) return null;
		upsertAuthProfile({
			profileId: PROFILE_ID,
			credential,
			agentDir: ctx.agentDir
		});
	}
	return applyZaiConfig(applyAuthProfileConfig(ctx.config, {
		profileId: PROFILE_ID,
		provider: PROVIDER_ID,
		mode: "api_key"
	}), {
		...nextEndpoint ? { endpoint: nextEndpoint } : {},
		...modelIdOverride ? { modelId: modelIdOverride } : {}
	});
}
function buildZaiApiKeyMethod(params) {
	return {
		id: params.id,
		label: params.choiceLabel,
		hint: params.choiceHint,
		kind: "api_key",
		wizard: {
			choiceId: params.choiceId,
			choiceLabel: params.choiceLabel,
			...params.choiceHint ? { choiceHint: params.choiceHint } : {},
			groupId: "zai",
			groupLabel: "Z.AI",
			groupHint: "GLM Coding Plan / Global / CN"
		},
		run: async (ctx) => await runZaiApiKeyAuth(ctx, params.endpoint),
		runNonInteractive: async (ctx) => await runZaiApiKeyAuthNonInteractive(ctx, params.endpoint)
	};
}
var zai_default = definePluginEntry({
	id: PROVIDER_ID,
	name: "Z.AI Provider",
	description: "Bundled Z.AI provider plugin",
	register(api) {
		api.registerProvider({
			id: PROVIDER_ID,
			label: "Z.AI",
			aliases: ["z-ai", "z.ai"],
			docsPath: "/providers/models",
			envVars: ["ZAI_API_KEY", "Z_AI_API_KEY"],
			auth: [
				buildZaiApiKeyMethod({
					id: "api-key",
					choiceId: "zai-api-key",
					choiceLabel: "Z.AI API key"
				}),
				buildZaiApiKeyMethod({
					id: "coding-global",
					choiceId: "zai-coding-global",
					choiceLabel: "Coding-Plan-Global",
					choiceHint: "GLM Coding Plan Global (api.z.ai)",
					endpoint: "coding-global"
				}),
				buildZaiApiKeyMethod({
					id: "coding-cn",
					choiceId: "zai-coding-cn",
					choiceLabel: "Coding-Plan-CN",
					choiceHint: "GLM Coding Plan CN (open.bigmodel.cn)",
					endpoint: "coding-cn"
				}),
				buildZaiApiKeyMethod({
					id: "global",
					choiceId: "zai-global",
					choiceLabel: "Global",
					choiceHint: "Z.AI Global (api.z.ai)",
					endpoint: "global"
				}),
				buildZaiApiKeyMethod({
					id: "cn",
					choiceId: "zai-cn",
					choiceLabel: "CN",
					choiceHint: "Z.AI CN (open.bigmodel.cn)",
					endpoint: "cn"
				})
			],
			resolveDynamicModel: (ctx) => resolveGlm5ForwardCompatModel(ctx),
			prepareExtraParams: (ctx) => {
				if (ctx.extraParams?.tool_stream !== void 0) return ctx.extraParams;
				return {
					...ctx.extraParams,
					tool_stream: true
				};
			},
			wrapStreamFn: (ctx) => createZaiToolStreamWrapper(ctx.streamFn, ctx.extraParams?.tool_stream !== false),
			isBinaryThinking: () => true,
			isModernModelRef: ({ modelId }) => {
				const lower = modelId.trim().toLowerCase();
				return lower.startsWith("glm-5") || lower.startsWith("glm-4.7") || lower.startsWith("glm-4.7-flash") || lower.startsWith("glm-4.7-flashx");
			},
			resolveUsageAuth: async (ctx) => {
				const apiKey = ctx.resolveApiKeyFromConfigAndStore({
					providerIds: [PROVIDER_ID, "z-ai"],
					envDirect: [ctx.env.ZAI_API_KEY, ctx.env.Z_AI_API_KEY]
				});
				if (apiKey) return { token: apiKey };
				const legacyToken = resolveLegacyPiAgentAccessToken(ctx.env, ["z-ai", "zai"]);
				return legacyToken ? { token: legacyToken } : null;
			},
			fetchUsageSnapshot: async (ctx) => await fetchZaiUsage(ctx.token, ctx.timeoutMs, ctx.fetchFn),
			isCacheTtlEligible: () => true
		});
		api.registerMediaUnderstandingProvider(zaiMediaUnderstandingProvider);
	}
});
//#endregion
export { zai_default as default };
