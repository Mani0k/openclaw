import { r as defineChannelPluginEntry } from "./core-CkfqhjML.js";
import { n as setSynologyRuntime, t as synologyChatPlugin } from "./channel-Bf6qFBXA.js";
//#region extensions/synology-chat/index.ts
var synology_chat_default = defineChannelPluginEntry({
	id: "synology-chat",
	name: "Synology Chat",
	description: "Native Synology Chat channel plugin for OpenClaw",
	plugin: synologyChatPlugin,
	setRuntime: setSynologyRuntime
});
//#endregion
export { synology_chat_default as t };
