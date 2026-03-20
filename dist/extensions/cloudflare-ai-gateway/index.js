import { Am as buildApiKeyCredential, Hm as validateApiKeyInput, Lm as normalizeApiKeyInput, Pm as ensureApiKeyFromOptionEnvOrPrompt, Zb as listProfilesForProvider, _y as resolveNonEnvSecretRefApiKeyMarker, ex as upsertAuthProfile, km as applyAuthProfileConfig, rx as ensureAuthProfileStore } from "../../auth-profiles-BRTv9vL6.js";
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
import { i as coerceSecretRef } from "../../types.secrets-CV05Fs_3.js";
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
import { it as resolveCloudflareAiGatewayBaseUrl, nt as CLOUDFLARE_AI_GATEWAY_DEFAULT_MODEL_REF, rt as buildCloudflareAiGatewayModelDefinition } from "../../provider-models-CtQu0lnx.js";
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
import "../../provider-onboard-CRs01d1L.js";
import { n as buildCloudflareAiGatewayConfigPatch, t as applyCloudflareAiGatewayConfig } from "../../onboard-Daew9fwa.js";
//#region extensions/cloudflare-ai-gateway/index.ts
const PROVIDER_ID = "cloudflare-ai-gateway";
const PROVIDER_ENV_VAR = "CLOUDFLARE_AI_GATEWAY_API_KEY";
const PROFILE_ID = "cloudflare-ai-gateway:default";
function resolveApiKeyFromCredential(cred) {
	if (!cred || cred.type !== "api_key") return;
	const keyRef = coerceSecretRef(cred.keyRef);
	if (keyRef && keyRef.id.trim()) return keyRef.source === "env" ? keyRef.id.trim() : resolveNonEnvSecretRefApiKeyMarker(keyRef.source);
	return cred.key?.trim() || void 0;
}
function resolveMetadataFromCredential(cred) {
	if (!cred || cred.type !== "api_key") return {};
	return {
		accountId: cred?.metadata?.accountId?.trim() || void 0,
		gatewayId: cred?.metadata?.gatewayId?.trim() || void 0
	};
}
async function resolveCloudflareGatewayMetadataInteractive(ctx) {
	let accountId = ctx.accountId?.trim() ?? "";
	let gatewayId = ctx.gatewayId?.trim() ?? "";
	if (!accountId) {
		const value = await ctx.prompter.text({
			message: "Enter Cloudflare Account ID",
			validate: (val) => String(val ?? "").trim() ? void 0 : "Account ID is required"
		});
		accountId = String(value ?? "").trim();
	}
	if (!gatewayId) {
		const value = await ctx.prompter.text({
			message: "Enter Cloudflare AI Gateway ID",
			validate: (val) => String(val ?? "").trim() ? void 0 : "Gateway ID is required"
		});
		gatewayId = String(value ?? "").trim();
	}
	return {
		accountId,
		gatewayId
	};
}
var cloudflare_ai_gateway_default = definePluginEntry({
	id: PROVIDER_ID,
	name: "Cloudflare AI Gateway Provider",
	description: "Bundled Cloudflare AI Gateway provider plugin",
	register(api) {
		api.registerProvider({
			id: PROVIDER_ID,
			label: "Cloudflare AI Gateway",
			docsPath: "/providers/cloudflare-ai-gateway",
			envVars: ["CLOUDFLARE_AI_GATEWAY_API_KEY"],
			auth: [{
				id: "api-key",
				label: "Cloudflare AI Gateway",
				hint: "Account ID + Gateway ID + API key",
				kind: "api_key",
				wizard: {
					choiceId: "cloudflare-ai-gateway-api-key",
					choiceLabel: "Cloudflare AI Gateway",
					choiceHint: "Account ID + Gateway ID + API key",
					groupId: "cloudflare-ai-gateway",
					groupLabel: "Cloudflare AI Gateway",
					groupHint: "Account ID + Gateway ID + API key"
				},
				run: async (ctx) => {
					const metadata = await resolveCloudflareGatewayMetadataInteractive({
						accountId: normalizeOptionalSecretInput(ctx.opts?.cloudflareAiGatewayAccountId),
						gatewayId: normalizeOptionalSecretInput(ctx.opts?.cloudflareAiGatewayGatewayId),
						prompter: ctx.prompter
					});
					let capturedSecretInput;
					let capturedCredential = false;
					let capturedMode;
					await ensureApiKeyFromOptionEnvOrPrompt({
						token: normalizeOptionalSecretInput(ctx.opts?.cloudflareAiGatewayApiKey),
						tokenProvider: "cloudflare-ai-gateway",
						secretInputMode: ctx.allowSecretRefPrompt === false ? ctx.secretInputMode ?? "plaintext" : ctx.secretInputMode,
						config: ctx.config,
						expectedProviders: [PROVIDER_ID],
						provider: PROVIDER_ID,
						envLabel: PROVIDER_ENV_VAR,
						promptMessage: "Enter Cloudflare AI Gateway API key",
						normalize: normalizeApiKeyInput,
						validate: validateApiKeyInput,
						prompter: ctx.prompter,
						setCredential: async (apiKey, mode) => {
							capturedSecretInput = apiKey;
							capturedCredential = true;
							capturedMode = mode;
						}
					});
					if (!capturedCredential) throw new Error("Missing Cloudflare AI Gateway API key.");
					return {
						profiles: [{
							profileId: PROFILE_ID,
							credential: buildApiKeyCredential(PROVIDER_ID, capturedSecretInput ?? "", {
								accountId: metadata.accountId,
								gatewayId: metadata.gatewayId
							}, capturedMode ? { secretInputMode: capturedMode } : void 0)
						}],
						configPatch: buildCloudflareAiGatewayConfigPatch(metadata),
						defaultModel: CLOUDFLARE_AI_GATEWAY_DEFAULT_MODEL_REF
					};
				},
				runNonInteractive: async (ctx) => {
					const storedMetadata = resolveMetadataFromCredential(ensureAuthProfileStore(ctx.agentDir, { allowKeychainPrompt: false }).profiles[PROFILE_ID]);
					const accountId = normalizeOptionalSecretInput(ctx.opts.cloudflareAiGatewayAccountId) ?? storedMetadata.accountId;
					const gatewayId = normalizeOptionalSecretInput(ctx.opts.cloudflareAiGatewayGatewayId) ?? storedMetadata.gatewayId;
					if (!accountId || !gatewayId) {
						ctx.runtime.error("Cloudflare AI Gateway setup requires --cloudflare-ai-gateway-account-id and --cloudflare-ai-gateway-gateway-id.");
						ctx.runtime.exit(1);
						return null;
					}
					const resolved = await ctx.resolveApiKey({
						provider: PROVIDER_ID,
						flagValue: normalizeOptionalSecretInput(ctx.opts.cloudflareAiGatewayApiKey),
						flagName: "--cloudflare-ai-gateway-api-key",
						envVar: PROVIDER_ENV_VAR
					});
					if (!resolved) return null;
					if (resolved.source !== "profile") {
						const credential = ctx.toApiKeyCredential({
							provider: PROVIDER_ID,
							resolved,
							metadata: {
								accountId,
								gatewayId
							}
						});
						if (!credential) return null;
						upsertAuthProfile({
							profileId: PROFILE_ID,
							credential,
							agentDir: ctx.agentDir
						});
					}
					return applyCloudflareAiGatewayConfig(applyAuthProfileConfig(ctx.config, {
						profileId: PROFILE_ID,
						provider: PROVIDER_ID,
						mode: "api_key"
					}), {
						accountId,
						gatewayId
					});
				}
			}],
			catalog: {
				order: "late",
				run: async (ctx) => {
					const authStore = ensureAuthProfileStore(ctx.agentDir, { allowKeychainPrompt: false });
					const envManagedApiKey = ctx.env[PROVIDER_ENV_VAR]?.trim() ? PROVIDER_ENV_VAR : void 0;
					for (const profileId of listProfilesForProvider(authStore, PROVIDER_ID)) {
						const cred = authStore.profiles[profileId];
						if (!cred || cred.type !== "api_key") continue;
						const apiKey = envManagedApiKey ?? resolveApiKeyFromCredential(cred);
						if (!apiKey) continue;
						const accountId = cred.metadata?.accountId?.trim();
						const gatewayId = cred.metadata?.gatewayId?.trim();
						if (!accountId || !gatewayId) continue;
						const baseUrl = resolveCloudflareAiGatewayBaseUrl({
							accountId,
							gatewayId
						});
						if (!baseUrl) continue;
						return { provider: {
							baseUrl,
							api: "anthropic-messages",
							apiKey,
							models: [buildCloudflareAiGatewayModelDefinition()]
						} };
					}
					return null;
				}
			}
		});
	}
});
//#endregion
export { cloudflare_ai_gateway_default as default };
