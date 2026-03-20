import { r as defineChannelPluginEntry } from "./core-CkfqhjML.js";
import { n as setNextcloudTalkRuntime, t as nextcloudTalkPlugin } from "./channel-C0-QrCZ0.js";
//#region extensions/nextcloud-talk/index.ts
var nextcloud_talk_default = defineChannelPluginEntry({
	id: "nextcloud-talk",
	name: "Nextcloud Talk",
	description: "Nextcloud Talk channel plugin",
	plugin: nextcloudTalkPlugin,
	setRuntime: setNextcloudTalkRuntime
});
//#endregion
export { nextcloud_talk_default as t };
