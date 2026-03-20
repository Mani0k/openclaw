import { Hf as assertOkOrThrowHttpError, Ln as createMoonshotThinkingWrapper, Om as createProviderApiKeyAuthMethod, Rn as resolveMoonshotThinkingType, Tf as describeImagesWithModel, Uf as normalizeBaseUrl, Wf as postJsonRequest, wf as describeImageWithModel } from "../../auth-profiles-BRTv9vL6.js";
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
import { D as setScopedCredentialValue, E as setProviderWebSearchPluginConfigValue, S as getScopedCredentialValue, T as resolveProviderWebSearchPluginConfig, _ as withTrustedWebSearchEndpoint, a as buildUnsupportedSearchFilterResponse, d as readProviderEnvValue, f as resolveSearchCacheTtlMs, i as buildSearchCacheKey, l as readCachedSearchPayload, m as resolveSearchTimeoutSeconds, p as resolveSearchCount, u as readConfiguredSecretString, v as writeCachedSearchPayload, w as mergeScopedSearchConfig } from "../../web-search-provider-common-auHN_hoZ.js";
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
import { n as buildSingleProviderApiKeyCatalog } from "../../provider-catalog-CDZGogfC.js";
import "../../config-schema-DPYhEs-I.js";
import "../../channel-plugin-common-Caet_c-Y.js";
import "../../channel-policy-DVtaxJzm.js";
import "../../method-scopes-B6vjJoS7.js";
import "../../routing-CxI46KPm.js";
import "../../identity-file-B-B_BEph.js";
import "../../channel-reply-pipeline-BuJis6lO.js";
import "../../registry-BENldjbS.js";
import "../../kilocode-shared-7aGwXVmM.js";
import "../../provider-models-CtQu0lnx.js";
import "../../provider-model-allowlist-Nj1CQpbi.js";
import "../../text-runtime-BlkXL8on.js";
import "../../core-CkfqhjML.js";
import { l as readNumberParam, p as readStringParam } from "../../common-O3cPx9qG.js";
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
import { o as wrapWebContent } from "../../external-content-PZa6YGDr.js";
import "../../security-runtime-DbOi6Gfa.js";
import "../../with-timeout-B0uxpDRd.js";
import "../../nodes-screen-CxgO6V8-.js";
import "../../system-run-command-eL3UfG17.js";
import "../../history-DJv_zyqe.js";
import "../../channel-summary-BrdCWVDX.js";
import "../../mcp-config-DSCYW_nV.js";
import "../../stagger-BYcgcbfR.js";
import "../../restart-stale-pids-oHLEE1EF.js";
import "../../provider-usage.fetch-DYK1V60V.js";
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
import { i as applyProviderConfigWithDefaultModelPreset } from "../../provider-onboarding-config-aL1W9UU3.js";
import { t as definePluginEntry } from "../../plugin-entry-DD5VsOIZ.js";
import "../../provider-onboard-CRs01d1L.js";
import "../../provider-stream-DfUykbdt.js";
import "../../provider-web-search-OX6B2uAB.js";
import "../../media-understanding-CJ2oklHC.js";
import { Type } from "@sinclair/typebox";
//#region extensions/moonshot/media-understanding-provider.ts
const DEFAULT_MOONSHOT_VIDEO_BASE_URL = "https://api.moonshot.ai/v1";
const DEFAULT_MOONSHOT_VIDEO_MODEL = "kimi-k2.5";
const DEFAULT_MOONSHOT_VIDEO_PROMPT = "Describe the video.";
function resolveModel(model) {
	return model?.trim() || DEFAULT_MOONSHOT_VIDEO_MODEL;
}
function resolvePrompt(prompt) {
	return prompt?.trim() || DEFAULT_MOONSHOT_VIDEO_PROMPT;
}
function coerceMoonshotText(payload) {
	const message = payload.choices?.[0]?.message;
	if (!message) return null;
	if (typeof message.content === "string" && message.content.trim()) return message.content.trim();
	if (Array.isArray(message.content)) {
		const text = message.content.map((part) => typeof part.text === "string" ? part.text.trim() : "").filter(Boolean).join("\n").trim();
		if (text) return text;
	}
	if (typeof message.reasoning_content === "string" && message.reasoning_content.trim()) return message.reasoning_content.trim();
	return null;
}
async function describeMoonshotVideo(params) {
	const fetchFn = params.fetchFn ?? fetch;
	const baseUrl = normalizeBaseUrl(params.baseUrl, DEFAULT_MOONSHOT_VIDEO_BASE_URL);
	const model = resolveModel(params.model);
	const mime = params.mime ?? "video/mp4";
	const prompt = resolvePrompt(params.prompt);
	const url = `${baseUrl}/chat/completions`;
	const headers = new Headers(params.headers);
	if (!headers.has("content-type")) headers.set("content-type", "application/json");
	if (!headers.has("authorization")) headers.set("authorization", `Bearer ${params.apiKey}`);
	const { response: res, release } = await postJsonRequest({
		url,
		headers,
		body: {
			model,
			messages: [{
				role: "user",
				content: [{
					type: "text",
					text: prompt
				}, {
					type: "video_url",
					video_url: { url: `data:${mime};base64,${params.buffer.toString("base64")}` }
				}]
			}]
		},
		timeoutMs: params.timeoutMs,
		fetchFn
	});
	try {
		await assertOkOrThrowHttpError(res, "Moonshot video description failed");
		const text = coerceMoonshotText(await res.json());
		if (!text) throw new Error("Moonshot video description response missing content");
		return {
			text,
			model
		};
	} finally {
		await release();
	}
}
const moonshotMediaUnderstandingProvider = {
	id: "moonshot",
	capabilities: ["image", "video"],
	describeImage: describeImageWithModel,
	describeImages: describeImagesWithModel,
	describeVideo: describeMoonshotVideo
};
//#endregion
//#region extensions/moonshot/provider-catalog.ts
const MOONSHOT_BASE_URL = "https://api.moonshot.ai/v1";
const MOONSHOT_DEFAULT_MODEL_ID = "kimi-k2.5";
const MOONSHOT_DEFAULT_CONTEXT_WINDOW = 256e3;
const MOONSHOT_DEFAULT_MAX_TOKENS = 8192;
const MOONSHOT_DEFAULT_COST = {
	input: 0,
	output: 0,
	cacheRead: 0,
	cacheWrite: 0
};
function buildMoonshotProvider() {
	return {
		baseUrl: MOONSHOT_BASE_URL,
		api: "openai-completions",
		models: [{
			id: MOONSHOT_DEFAULT_MODEL_ID,
			name: "Kimi K2.5",
			reasoning: false,
			input: ["text", "image"],
			cost: MOONSHOT_DEFAULT_COST,
			contextWindow: MOONSHOT_DEFAULT_CONTEXT_WINDOW,
			maxTokens: MOONSHOT_DEFAULT_MAX_TOKENS
		}]
	};
}
//#endregion
//#region extensions/moonshot/onboard.ts
const MOONSHOT_CN_BASE_URL = "https://api.moonshot.cn/v1";
const MOONSHOT_DEFAULT_MODEL_REF = `moonshot/${MOONSHOT_DEFAULT_MODEL_ID}`;
function applyMoonshotProviderConfigWithBaseUrl(cfg, baseUrl, primaryModelRef) {
	const defaultModel = buildMoonshotProvider().models[0];
	if (!defaultModel) return cfg;
	return applyProviderConfigWithDefaultModelPreset(cfg, {
		providerId: "moonshot",
		api: "openai-completions",
		baseUrl,
		defaultModel,
		defaultModelId: MOONSHOT_DEFAULT_MODEL_ID,
		aliases: [{
			modelRef: MOONSHOT_DEFAULT_MODEL_REF,
			alias: "Kimi"
		}],
		primaryModelRef
	});
}
function applyMoonshotConfig(cfg) {
	return applyMoonshotProviderConfigWithBaseUrl(cfg, MOONSHOT_BASE_URL, MOONSHOT_DEFAULT_MODEL_REF);
}
function applyMoonshotConfigCn(cfg) {
	return applyMoonshotProviderConfigWithBaseUrl(cfg, MOONSHOT_CN_BASE_URL, MOONSHOT_DEFAULT_MODEL_REF);
}
//#endregion
//#region extensions/moonshot/src/kimi-web-search-provider.ts
const DEFAULT_KIMI_BASE_URL = "https://api.moonshot.ai/v1";
const DEFAULT_KIMI_MODEL = "moonshot-v1-128k";
const KIMI_WEB_SEARCH_TOOL = {
	type: "builtin_function",
	function: { name: "$web_search" }
};
function resolveKimiConfig(searchConfig) {
	const kimi = searchConfig?.kimi;
	return kimi && typeof kimi === "object" && !Array.isArray(kimi) ? kimi : {};
}
function resolveKimiApiKey(kimi) {
	return readConfiguredSecretString(kimi?.apiKey, "tools.web.search.kimi.apiKey") ?? readProviderEnvValue(["KIMI_API_KEY", "MOONSHOT_API_KEY"]);
}
function resolveKimiModel(kimi) {
	return (typeof kimi?.model === "string" ? kimi.model.trim() : "") || DEFAULT_KIMI_MODEL;
}
function resolveKimiBaseUrl(kimi) {
	return (typeof kimi?.baseUrl === "string" ? kimi.baseUrl.trim() : "") || DEFAULT_KIMI_BASE_URL;
}
function extractKimiMessageText(message) {
	const content = message?.content?.trim();
	if (content) return content;
	return message?.reasoning_content?.trim() || void 0;
}
function extractKimiCitations(data) {
	const citations = (data.search_results ?? []).map((entry) => entry.url?.trim()).filter((url) => Boolean(url));
	for (const toolCall of data.choices?.[0]?.message?.tool_calls ?? []) {
		const rawArguments = toolCall.function?.arguments;
		if (!rawArguments) continue;
		try {
			const parsed = JSON.parse(rawArguments);
			if (typeof parsed.url === "string" && parsed.url.trim()) citations.push(parsed.url.trim());
			for (const result of parsed.search_results ?? []) if (typeof result.url === "string" && result.url.trim()) citations.push(result.url.trim());
		} catch {}
	}
	return [...new Set(citations)];
}
function buildKimiToolResultContent(data) {
	return JSON.stringify({ search_results: (data.search_results ?? []).map((entry) => ({
		title: entry.title ?? "",
		url: entry.url ?? "",
		content: entry.content ?? ""
	})) });
}
async function runKimiSearch(params) {
	const endpoint = `${params.baseUrl.trim().replace(/\/$/, "")}/chat/completions`;
	const messages = [{
		role: "user",
		content: params.query
	}];
	const collectedCitations = /* @__PURE__ */ new Set();
	for (let round = 0; round < 3; round += 1) {
		const next = await withTrustedWebSearchEndpoint({
			url: endpoint,
			timeoutSeconds: params.timeoutSeconds,
			init: {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${params.apiKey}`
				},
				body: JSON.stringify({
					model: params.model,
					messages,
					tools: [KIMI_WEB_SEARCH_TOOL]
				})
			}
		}, async (res) => {
			if (!res.ok) {
				const detail = await res.text();
				throw new Error(`Kimi API error (${res.status}): ${detail || res.statusText}`);
			}
			const data = await res.json();
			for (const citation of extractKimiCitations(data)) collectedCitations.add(citation);
			const choice = data.choices?.[0];
			const message = choice?.message;
			const text = extractKimiMessageText(message);
			const toolCalls = message?.tool_calls ?? [];
			if (choice?.finish_reason !== "tool_calls" || toolCalls.length === 0) return {
				done: true,
				content: text ?? "No response",
				citations: [...collectedCitations]
			};
			messages.push({
				role: "assistant",
				content: message?.content ?? "",
				...message?.reasoning_content ? { reasoning_content: message.reasoning_content } : {},
				tool_calls: toolCalls
			});
			const toolContent = buildKimiToolResultContent(data);
			let pushed = false;
			for (const toolCall of toolCalls) {
				const toolCallId = toolCall.id?.trim();
				if (!toolCallId) continue;
				pushed = true;
				messages.push({
					role: "tool",
					tool_call_id: toolCallId,
					content: toolContent
				});
			}
			if (!pushed) return {
				done: true,
				content: text ?? "No response",
				citations: [...collectedCitations]
			};
			return { done: false };
		});
		if (next.done) return {
			content: next.content,
			citations: next.citations
		};
	}
	return {
		content: "Search completed but no final answer was produced.",
		citations: [...collectedCitations]
	};
}
function createKimiSchema() {
	return Type.Object({
		query: Type.String({ description: "Search query string." }),
		count: Type.Optional(Type.Number({
			description: "Number of results to return (1-10).",
			minimum: 1,
			maximum: 10
		})),
		country: Type.Optional(Type.String({ description: "Not supported by Kimi." })),
		language: Type.Optional(Type.String({ description: "Not supported by Kimi." })),
		freshness: Type.Optional(Type.String({ description: "Not supported by Kimi." })),
		date_after: Type.Optional(Type.String({ description: "Not supported by Kimi." })),
		date_before: Type.Optional(Type.String({ description: "Not supported by Kimi." }))
	});
}
function createKimiToolDefinition(searchConfig) {
	return {
		description: "Search the web using Kimi by Moonshot. Returns AI-synthesized answers with citations from native $web_search.",
		parameters: createKimiSchema(),
		execute: async (args) => {
			const params = args;
			const unsupportedResponse = buildUnsupportedSearchFilterResponse(params, "kimi");
			if (unsupportedResponse) return unsupportedResponse;
			const kimiConfig = resolveKimiConfig(searchConfig);
			const apiKey = resolveKimiApiKey(kimiConfig);
			if (!apiKey) return {
				error: "missing_kimi_api_key",
				message: "web_search (kimi) needs a Moonshot API key. Set KIMI_API_KEY or MOONSHOT_API_KEY in the Gateway environment, or configure tools.web.search.kimi.apiKey.",
				docs: "https://docs.openclaw.ai/tools/web"
			};
			const query = readStringParam(params, "query", { required: true });
			const count = readNumberParam(params, "count", { integer: true }) ?? searchConfig?.maxResults ?? void 0;
			const model = resolveKimiModel(kimiConfig);
			const baseUrl = resolveKimiBaseUrl(kimiConfig);
			const cacheKey = buildSearchCacheKey([
				"kimi",
				query,
				resolveSearchCount(count, 5),
				baseUrl,
				model
			]);
			const cached = readCachedSearchPayload(cacheKey);
			if (cached) return cached;
			const start = Date.now();
			const result = await runKimiSearch({
				query,
				apiKey,
				baseUrl,
				model,
				timeoutSeconds: resolveSearchTimeoutSeconds(searchConfig)
			});
			const payload = {
				query,
				provider: "kimi",
				model,
				tookMs: Date.now() - start,
				externalContent: {
					untrusted: true,
					source: "web_search",
					provider: "kimi",
					wrapped: true
				},
				content: wrapWebContent(result.content),
				citations: result.citations
			};
			writeCachedSearchPayload(cacheKey, payload, resolveSearchCacheTtlMs(searchConfig));
			return payload;
		}
	};
}
function createKimiWebSearchProvider() {
	return {
		id: "kimi",
		label: "Kimi (Moonshot)",
		hint: "Moonshot web search",
		envVars: ["KIMI_API_KEY", "MOONSHOT_API_KEY"],
		placeholder: "sk-...",
		signupUrl: "https://platform.moonshot.cn/",
		docsUrl: "https://docs.openclaw.ai/tools/web",
		autoDetectOrder: 40,
		credentialPath: "plugins.entries.moonshot.config.webSearch.apiKey",
		inactiveSecretPaths: ["plugins.entries.moonshot.config.webSearch.apiKey"],
		getCredentialValue: (searchConfig) => getScopedCredentialValue(searchConfig, "kimi"),
		setCredentialValue: (searchConfigTarget, value) => setScopedCredentialValue(searchConfigTarget, "kimi", value),
		getConfiguredCredentialValue: (config) => resolveProviderWebSearchPluginConfig(config, "moonshot")?.apiKey,
		setConfiguredCredentialValue: (configTarget, value) => {
			setProviderWebSearchPluginConfigValue(configTarget, "moonshot", "apiKey", value);
		},
		createTool: (ctx) => createKimiToolDefinition(mergeScopedSearchConfig(ctx.searchConfig, "kimi", resolveProviderWebSearchPluginConfig(ctx.config, "moonshot")))
	};
}
//#endregion
//#region extensions/moonshot/index.ts
const PROVIDER_ID = "moonshot";
var moonshot_default = definePluginEntry({
	id: PROVIDER_ID,
	name: "Moonshot Provider",
	description: "Bundled Moonshot provider plugin",
	register(api) {
		api.registerProvider({
			id: PROVIDER_ID,
			label: "Moonshot",
			docsPath: "/providers/moonshot",
			envVars: ["MOONSHOT_API_KEY"],
			auth: [createProviderApiKeyAuthMethod({
				providerId: PROVIDER_ID,
				methodId: "api-key",
				label: "Kimi API key (.ai)",
				hint: "Kimi K2.5 + Kimi",
				optionKey: "moonshotApiKey",
				flagName: "--moonshot-api-key",
				envVar: "MOONSHOT_API_KEY",
				promptMessage: "Enter Moonshot API key",
				defaultModel: MOONSHOT_DEFAULT_MODEL_REF,
				expectedProviders: ["moonshot"],
				applyConfig: (cfg) => applyMoonshotConfig(cfg),
				wizard: {
					choiceId: "moonshot-api-key",
					choiceLabel: "Kimi API key (.ai)",
					groupId: "moonshot",
					groupLabel: "Moonshot AI (Kimi K2.5)",
					groupHint: "Kimi K2.5 + Kimi"
				}
			}), createProviderApiKeyAuthMethod({
				providerId: PROVIDER_ID,
				methodId: "api-key-cn",
				label: "Kimi API key (.cn)",
				hint: "Kimi K2.5 + Kimi",
				optionKey: "moonshotApiKey",
				flagName: "--moonshot-api-key",
				envVar: "MOONSHOT_API_KEY",
				promptMessage: "Enter Moonshot API key (.cn)",
				defaultModel: MOONSHOT_DEFAULT_MODEL_REF,
				expectedProviders: ["moonshot"],
				applyConfig: (cfg) => applyMoonshotConfigCn(cfg),
				wizard: {
					choiceId: "moonshot-api-key-cn",
					choiceLabel: "Kimi API key (.cn)",
					groupId: "moonshot",
					groupLabel: "Moonshot AI (Kimi K2.5)",
					groupHint: "Kimi K2.5 + Kimi"
				}
			})],
			catalog: {
				order: "simple",
				run: (ctx) => buildSingleProviderApiKeyCatalog({
					ctx,
					providerId: PROVIDER_ID,
					buildProvider: buildMoonshotProvider,
					allowExplicitBaseUrl: true
				})
			},
			wrapStreamFn: (ctx) => {
				const thinkingType = resolveMoonshotThinkingType({
					configuredThinking: ctx.extraParams?.thinking,
					thinkingLevel: ctx.thinkingLevel
				});
				return createMoonshotThinkingWrapper(ctx.streamFn, thinkingType);
			}
		});
		api.registerMediaUnderstandingProvider(moonshotMediaUnderstandingProvider);
		api.registerWebSearchProvider(createKimiWebSearchProvider());
	}
});
//#endregion
export { moonshot_default as default };
