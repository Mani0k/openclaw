import { r as defineChannelPluginEntry } from "./core-CkfqhjML.js";
import { t as zaloPlugin } from "./channel-CKBZrw3T.js";
import { n as setZaloRuntime } from "./runtime-Q3P0T3xT.js";
//#region extensions/zalo/index.ts
var zalo_default = defineChannelPluginEntry({
	id: "zalo",
	name: "Zalo",
	description: "Zalo channel plugin",
	plugin: zaloPlugin,
	setRuntime: setZaloRuntime
});
//#endregion
export { zalo_default as t };
