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
import { m as MarkdownConfigSchema } from "../zod-schema.core-CQKQOcOo.js";
import "../path-alias-guards-CyuAsiTz.js";
import "../fs-safe-D5HbUT6s.js";
import "../runtime-Cwfzm34H.js";
import "../registry-B0aJSGU2.js";
import "../plugins-B_Xgtsj0.js";
import { t as emptyPluginConfigSchema } from "../config-schema-DIDk618p.js";
import { r as buildChannelConfigSchema } from "../config-schema-DPYhEs-I.js";
import { t as createChannelReplyPipeline } from "../channel-reply-pipeline-BuJis6lO.js";
import "../setup-binary-CZBZCE0h.js";
import "../signal-cli-install-CwZpJcHw.js";
import "../setup-wizard-proxy-BrBY0P6e.js";
import "../setup-BcXshwwY.js";
import { t as createOptionalChannelSetupSurface } from "../channel-setup-BDURJGYP.js";
//#region src/plugin-sdk/twitch.ts
const twitchSetup = createOptionalChannelSetupSurface({
	channel: "twitch",
	label: "Twitch",
	npmSpec: "@openclaw/twitch"
});
const twitchSetupAdapter = twitchSetup.setupAdapter;
const twitchSetupWizard = twitchSetup.setupWizard;
//#endregion
export { DEFAULT_ACCOUNT_ID, MarkdownConfigSchema, buildChannelConfigSchema, createChannelReplyPipeline, emptyPluginConfigSchema, formatDocsLink, normalizeAccountId, twitchSetupAdapter, twitchSetupWizard };
