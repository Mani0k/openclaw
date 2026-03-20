import { Hf as assertOkOrThrowHttpError, Om as createProviderApiKeyAuthMethod, Tf as describeImagesWithModel, Uf as normalizeBaseUrl, Wf as postJsonRequest, wf as describeImageWithModel } from "../../auth-profiles-BRTv9vL6.js";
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
import { t as normalizeGoogleModelId } from "../../model-id-normalization-BkWYE9OL.js";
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
import "../../config-schema-DPYhEs-I.js";
import "../../channel-plugin-common-Caet_c-Y.js";
import "../../channel-policy-DVtaxJzm.js";
import "../../method-scopes-B6vjJoS7.js";
import "../../routing-CxI46KPm.js";
import "../../identity-file-B-B_BEph.js";
import "../../channel-reply-pipeline-BuJis6lO.js";
import "../../registry-BENldjbS.js";
import "../../kilocode-shared-7aGwXVmM.js";
import { ot as GOOGLE_GEMINI_DEFAULT_MODEL, pt as cloneFirstTemplateModel, ut as applyGoogleGeminiModelDefault } from "../../provider-models-CtQu0lnx.js";
import "../../provider-model-allowlist-Nj1CQpbi.js";
import "../../text-runtime-BlkXL8on.js";
import { p as buildOauthProviderAuthResult } from "../../core-CkfqhjML.js";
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
import { r as fetchGeminiUsage } from "../../provider-usage.fetch-DYK1V60V.js";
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
import { t as parseGeminiAuth } from "../../gemini-auth-BqCfErH8.js";
import "../../query-expansion-PxwOZ5Bi.js";
import "../../cli-utils-uCreAbPp.js";
import "../../help-format-CowDd-ge.js";
import "../../progress-C-ZKUACo.js";
import "../../cli-runtime-BGfXJANA.js";
import { n as buildGoogleImageGenerationProvider } from "../../image-generation-CipkHve3.js";
import { t as definePluginEntry } from "../../plugin-entry-DD5VsOIZ.js";
import { l as createGoogleThinkingPayloadWrapper } from "../../provider-stream-DfUykbdt.js";
import "../../provider-usage-CR2csF28.js";
import { r as resolveCitationRedirectUrl } from "../../provider-web-search-OX6B2uAB.js";
import "../../media-understanding-CJ2oklHC.js";
import { Type } from "@sinclair/typebox";
//#region extensions/google/provider-models.ts
const GEMINI_3_1_PRO_PREFIX = "gemini-3.1-pro";
const GEMINI_3_1_FLASH_PREFIX = "gemini-3.1-flash";
const GEMINI_3_1_PRO_TEMPLATE_IDS = ["gemini-3-pro-preview"];
const GEMINI_3_1_FLASH_TEMPLATE_IDS = ["gemini-3-flash-preview"];
function resolveGoogle31ForwardCompatModel(params) {
	const trimmed = params.ctx.modelId.trim();
	const lower = trimmed.toLowerCase();
	let templateIds;
	if (lower.startsWith(GEMINI_3_1_PRO_PREFIX)) templateIds = GEMINI_3_1_PRO_TEMPLATE_IDS;
	else if (lower.startsWith(GEMINI_3_1_FLASH_PREFIX)) templateIds = GEMINI_3_1_FLASH_TEMPLATE_IDS;
	else return;
	return cloneFirstTemplateModel({
		providerId: params.providerId,
		modelId: trimmed,
		templateIds,
		ctx: params.ctx,
		patch: { reasoning: true }
	});
}
function isModernGoogleModel(modelId) {
	return modelId.trim().toLowerCase().startsWith("gemini-3");
}
//#endregion
//#region extensions/google/gemini-cli-provider.ts
const PROVIDER_ID = "google-gemini-cli";
const PROVIDER_LABEL = "Gemini CLI OAuth";
const DEFAULT_MODEL = "google-gemini-cli/gemini-3.1-pro-preview";
const ENV_VARS = [
	"OPENCLAW_GEMINI_OAUTH_CLIENT_ID",
	"OPENCLAW_GEMINI_OAUTH_CLIENT_SECRET",
	"GEMINI_CLI_OAUTH_CLIENT_ID",
	"GEMINI_CLI_OAUTH_CLIENT_SECRET"
];
function parseGoogleUsageToken(apiKey) {
	try {
		const parsed = JSON.parse(apiKey);
		if (typeof parsed?.token === "string") return parsed.token;
	} catch {}
	return apiKey;
}
function formatGoogleOauthApiKey(cred) {
	if (cred.type !== "oauth" || typeof cred.access !== "string" || !cred.access.trim()) return "";
	return JSON.stringify({
		token: cred.access,
		projectId: cred.projectId
	});
}
async function fetchGeminiCliUsage(ctx) {
	return await fetchGeminiUsage(ctx.token, ctx.timeoutMs, ctx.fetchFn, PROVIDER_ID);
}
function registerGoogleGeminiCliProvider(api) {
	api.registerProvider({
		id: PROVIDER_ID,
		label: PROVIDER_LABEL,
		docsPath: "/providers/models",
		aliases: ["gemini-cli"],
		envVars: ENV_VARS,
		auth: [{
			id: "oauth",
			label: "Google OAuth",
			hint: "PKCE + localhost callback",
			kind: "oauth",
			run: async (ctx) => {
				await ctx.prompter.note([
					"This is an unofficial integration and is not endorsed by Google.",
					"Some users have reported account restrictions or suspensions after using third-party Gemini CLI and Antigravity OAuth clients.",
					"Proceed only if you understand and accept this risk."
				].join("\n"), "Google Gemini CLI caution");
				if (!await ctx.prompter.confirm({
					message: "Continue with Google Gemini CLI OAuth?",
					initialValue: false
				})) {
					await ctx.prompter.note("Skipped Google Gemini CLI OAuth setup.", "Setup skipped");
					return { profiles: [] };
				}
				const spin = ctx.prompter.progress("Starting Gemini CLI OAuth…");
				try {
					const { loginGeminiCliOAuth } = await import("../../oauth.runtime-CNxWiAQI.js");
					const result = await loginGeminiCliOAuth({
						isRemote: ctx.isRemote,
						openUrl: ctx.openUrl,
						log: (msg) => ctx.runtime.log(msg),
						note: ctx.prompter.note,
						prompt: async (message) => String(await ctx.prompter.text({ message })),
						progress: spin
					});
					spin.stop("Gemini CLI OAuth complete");
					return buildOauthProviderAuthResult({
						providerId: PROVIDER_ID,
						defaultModel: DEFAULT_MODEL,
						access: result.access,
						refresh: result.refresh,
						expires: result.expires,
						email: result.email,
						credentialExtra: { projectId: result.projectId },
						notes: ["If requests fail, set GOOGLE_CLOUD_PROJECT or GOOGLE_CLOUD_PROJECT_ID."]
					});
				} catch (err) {
					spin.stop("Gemini CLI OAuth failed");
					await ctx.prompter.note("Trouble with OAuth? Ensure your Google account has Gemini CLI access.", "OAuth help");
					throw err;
				}
			}
		}],
		wizard: { setup: {
			choiceId: "google-gemini-cli",
			choiceLabel: "Gemini CLI OAuth",
			choiceHint: "Google OAuth with project-aware token payload",
			methodId: "oauth"
		} },
		resolveDynamicModel: (ctx) => resolveGoogle31ForwardCompatModel({
			providerId: PROVIDER_ID,
			ctx
		}),
		isModernModelRef: ({ modelId }) => isModernGoogleModel(modelId),
		formatApiKey: (cred) => formatGoogleOauthApiKey(cred),
		resolveUsageAuth: async (ctx) => {
			const auth = await ctx.resolveOAuthToken();
			if (!auth) return null;
			return {
				...auth,
				token: parseGoogleUsageToken(auth.token)
			};
		},
		fetchUsageSnapshot: async (ctx) => await fetchGeminiCliUsage(ctx)
	});
}
//#endregion
//#region extensions/google/media-understanding-provider.ts
const DEFAULT_GOOGLE_AUDIO_BASE_URL = "https://generativelanguage.googleapis.com/v1beta";
const DEFAULT_GOOGLE_VIDEO_BASE_URL = "https://generativelanguage.googleapis.com/v1beta";
const DEFAULT_GOOGLE_AUDIO_MODEL = "gemini-3-flash-preview";
const DEFAULT_GOOGLE_VIDEO_MODEL = "gemini-3-flash-preview";
const DEFAULT_GOOGLE_AUDIO_PROMPT = "Transcribe the audio.";
const DEFAULT_GOOGLE_VIDEO_PROMPT = "Describe the video.";
async function generateGeminiInlineDataText(params) {
	const fetchFn = params.fetchFn ?? fetch;
	const baseUrl = normalizeBaseUrl(params.baseUrl, params.defaultBaseUrl);
	const allowPrivate = Boolean(params.baseUrl?.trim());
	const model = (() => {
		const trimmed = params.model?.trim();
		if (!trimmed) return params.defaultModel;
		return normalizeGoogleModelId(trimmed);
	})();
	const url = `${baseUrl}/models/${model}:generateContent`;
	const authHeaders = parseGeminiAuth(params.apiKey);
	const headers = new Headers(params.headers);
	for (const [key, value] of Object.entries(authHeaders.headers)) if (!headers.has(key)) headers.set(key, value);
	const { response: res, release } = await postJsonRequest({
		url,
		headers,
		body: { contents: [{
			role: "user",
			parts: [{ text: params.prompt?.trim() || params.defaultPrompt }, { inline_data: {
				mime_type: params.mime ?? params.defaultMime,
				data: params.buffer.toString("base64")
			} }]
		}] },
		timeoutMs: params.timeoutMs,
		fetchFn,
		allowPrivateNetwork: allowPrivate
	});
	try {
		await assertOkOrThrowHttpError(res, params.httpErrorLabel);
		const text = ((await res.json()).candidates?.[0]?.content?.parts ?? []).map((part) => part?.text?.trim()).filter(Boolean).join("\n");
		if (!text) throw new Error(params.missingTextError);
		return {
			text,
			model
		};
	} finally {
		await release();
	}
}
async function transcribeGeminiAudio(params) {
	const { text, model } = await generateGeminiInlineDataText({
		...params,
		defaultBaseUrl: DEFAULT_GOOGLE_AUDIO_BASE_URL,
		defaultModel: DEFAULT_GOOGLE_AUDIO_MODEL,
		defaultPrompt: DEFAULT_GOOGLE_AUDIO_PROMPT,
		defaultMime: "audio/wav",
		httpErrorLabel: "Audio transcription failed",
		missingTextError: "Audio transcription response missing text"
	});
	return {
		text,
		model
	};
}
async function describeGeminiVideo(params) {
	const { text, model } = await generateGeminiInlineDataText({
		...params,
		defaultBaseUrl: DEFAULT_GOOGLE_VIDEO_BASE_URL,
		defaultModel: DEFAULT_GOOGLE_VIDEO_MODEL,
		defaultPrompt: DEFAULT_GOOGLE_VIDEO_PROMPT,
		defaultMime: "video/mp4",
		httpErrorLabel: "Video description failed",
		missingTextError: "Video description response missing text"
	});
	return {
		text,
		model
	};
}
const googleMediaUnderstandingProvider = {
	id: "google",
	capabilities: [
		"image",
		"audio",
		"video"
	],
	describeImage: describeImageWithModel,
	describeImages: describeImagesWithModel,
	transcribeAudio: transcribeGeminiAudio,
	describeVideo: describeGeminiVideo
};
//#endregion
//#region extensions/google/src/gemini-web-search-provider.ts
const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";
const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta";
function resolveGeminiConfig(searchConfig) {
	const gemini = searchConfig?.gemini;
	return gemini && typeof gemini === "object" && !Array.isArray(gemini) ? gemini : {};
}
function resolveGeminiApiKey(gemini) {
	return readConfiguredSecretString(gemini?.apiKey, "tools.web.search.gemini.apiKey") ?? readProviderEnvValue(["GEMINI_API_KEY"]);
}
function resolveGeminiModel(gemini) {
	return (typeof gemini?.model === "string" ? gemini.model.trim() : "") || DEFAULT_GEMINI_MODEL;
}
async function runGeminiSearch(params) {
	return withTrustedWebSearchEndpoint({
		url: `${GEMINI_API_BASE}/models/${params.model}:generateContent`,
		timeoutSeconds: params.timeoutSeconds,
		init: {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"x-goog-api-key": params.apiKey
			},
			body: JSON.stringify({
				contents: [{ parts: [{ text: params.query }] }],
				tools: [{ google_search: {} }]
			})
		}
	}, async (res) => {
		if (!res.ok) {
			const safeDetail = (await res.text() || res.statusText).replace(/key=[^&\s]+/gi, "key=***");
			throw new Error(`Gemini API error (${res.status}): ${safeDetail}`);
		}
		let data;
		try {
			data = await res.json();
		} catch (error) {
			const safeError = String(error).replace(/key=[^&\s]+/gi, "key=***");
			throw new Error(`Gemini API returned invalid JSON: ${safeError}`, { cause: error });
		}
		if (data.error) {
			const rawMessage = data.error.message || data.error.status || "unknown";
			throw new Error(`Gemini API error (${data.error.code}): ${rawMessage.replace(/key=[^&\s]+/gi, "key=***")}`);
		}
		const candidate = data.candidates?.[0];
		const content = candidate?.content?.parts?.map((part) => part.text).filter(Boolean).join("\n") ?? "No response";
		const rawCitations = (candidate?.groundingMetadata?.groundingChunks ?? []).filter((chunk) => chunk.web?.uri).map((chunk) => ({
			url: chunk.web.uri,
			title: chunk.web?.title || void 0
		}));
		const citations = [];
		for (let index = 0; index < rawCitations.length; index += 10) {
			const batch = rawCitations.slice(index, index + 10);
			const resolved = await Promise.all(batch.map(async (citation) => ({
				...citation,
				url: await resolveCitationRedirectUrl(citation.url)
			})));
			citations.push(...resolved);
		}
		return {
			content,
			citations
		};
	});
}
function createGeminiSchema() {
	return Type.Object({
		query: Type.String({ description: "Search query string." }),
		count: Type.Optional(Type.Number({
			description: "Number of results to return (1-10).",
			minimum: 1,
			maximum: 10
		})),
		country: Type.Optional(Type.String({ description: "Not supported by Gemini." })),
		language: Type.Optional(Type.String({ description: "Not supported by Gemini." })),
		freshness: Type.Optional(Type.String({ description: "Not supported by Gemini." })),
		date_after: Type.Optional(Type.String({ description: "Not supported by Gemini." })),
		date_before: Type.Optional(Type.String({ description: "Not supported by Gemini." }))
	});
}
function createGeminiToolDefinition(searchConfig) {
	return {
		description: "Search the web using Gemini with Google Search grounding. Returns AI-synthesized answers with citations from Google Search.",
		parameters: createGeminiSchema(),
		execute: async (args) => {
			const params = args;
			const unsupportedResponse = buildUnsupportedSearchFilterResponse(params, "gemini");
			if (unsupportedResponse) return unsupportedResponse;
			const geminiConfig = resolveGeminiConfig(searchConfig);
			const apiKey = resolveGeminiApiKey(geminiConfig);
			if (!apiKey) return {
				error: "missing_gemini_api_key",
				message: "web_search (gemini) needs an API key. Set GEMINI_API_KEY in the Gateway environment, or configure tools.web.search.gemini.apiKey.",
				docs: "https://docs.openclaw.ai/tools/web"
			};
			const query = readStringParam(params, "query", { required: true });
			const count = readNumberParam(params, "count", { integer: true }) ?? searchConfig?.maxResults ?? void 0;
			const model = resolveGeminiModel(geminiConfig);
			const cacheKey = buildSearchCacheKey([
				"gemini",
				query,
				resolveSearchCount(count, 5),
				model
			]);
			const cached = readCachedSearchPayload(cacheKey);
			if (cached) return cached;
			const start = Date.now();
			const result = await runGeminiSearch({
				query,
				apiKey,
				model,
				timeoutSeconds: resolveSearchTimeoutSeconds(searchConfig)
			});
			const payload = {
				query,
				provider: "gemini",
				model,
				tookMs: Date.now() - start,
				externalContent: {
					untrusted: true,
					source: "web_search",
					provider: "gemini",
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
function createGeminiWebSearchProvider() {
	return {
		id: "gemini",
		label: "Gemini (Google Search)",
		hint: "Google Search grounding · AI-synthesized",
		envVars: ["GEMINI_API_KEY"],
		placeholder: "AIza...",
		signupUrl: "https://aistudio.google.com/apikey",
		docsUrl: "https://docs.openclaw.ai/tools/web",
		autoDetectOrder: 20,
		credentialPath: "plugins.entries.google.config.webSearch.apiKey",
		inactiveSecretPaths: ["plugins.entries.google.config.webSearch.apiKey"],
		getCredentialValue: (searchConfig) => getScopedCredentialValue(searchConfig, "gemini"),
		setCredentialValue: (searchConfigTarget, value) => setScopedCredentialValue(searchConfigTarget, "gemini", value),
		getConfiguredCredentialValue: (config) => resolveProviderWebSearchPluginConfig(config, "google")?.apiKey,
		setConfiguredCredentialValue: (configTarget, value) => {
			setProviderWebSearchPluginConfigValue(configTarget, "google", "apiKey", value);
		},
		createTool: (ctx) => createGeminiToolDefinition(mergeScopedSearchConfig(ctx.searchConfig, "gemini", resolveProviderWebSearchPluginConfig(ctx.config, "google")))
	};
}
//#endregion
//#region extensions/google/index.ts
var google_default = definePluginEntry({
	id: "google",
	name: "Google Plugin",
	description: "Bundled Google plugin",
	register(api) {
		api.registerProvider({
			id: "google",
			label: "Google AI Studio",
			docsPath: "/providers/models",
			envVars: ["GEMINI_API_KEY", "GOOGLE_API_KEY"],
			auth: [createProviderApiKeyAuthMethod({
				providerId: "google",
				methodId: "api-key",
				label: "Google Gemini API key",
				hint: "AI Studio / Gemini API key",
				optionKey: "geminiApiKey",
				flagName: "--gemini-api-key",
				envVar: "GEMINI_API_KEY",
				promptMessage: "Enter Gemini API key",
				defaultModel: GOOGLE_GEMINI_DEFAULT_MODEL,
				expectedProviders: ["google"],
				applyConfig: (cfg) => applyGoogleGeminiModelDefault(cfg).next,
				wizard: {
					choiceId: "gemini-api-key",
					choiceLabel: "Google Gemini API key",
					groupId: "google",
					groupLabel: "Google",
					groupHint: "Gemini API key + OAuth"
				}
			})],
			resolveDynamicModel: (ctx) => resolveGoogle31ForwardCompatModel({
				providerId: "google",
				ctx
			}),
			wrapStreamFn: (ctx) => createGoogleThinkingPayloadWrapper(ctx.streamFn, ctx.thinkingLevel),
			isModernModelRef: ({ modelId }) => isModernGoogleModel(modelId)
		});
		registerGoogleGeminiCliProvider(api);
		api.registerImageGenerationProvider(buildGoogleImageGenerationProvider());
		api.registerMediaUnderstandingProvider(googleMediaUnderstandingProvider);
		api.registerWebSearchProvider(createGeminiWebSearchProvider());
	}
});
//#endregion
export { google_default as default };
