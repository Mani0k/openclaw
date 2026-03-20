import "../../logger-DuCGUzrw.js";
import "../../paths--dpZs6PJ.js";
import "../../theme-CWrxY1-_.js";
import "../../globals-CaOBH8qO.js";
import "../../subsystem-BZjCymz3.js";
import "../../ansi-cwY8Vrne.js";
import "../../utils-D-Q_XXg8.js";
import "../../boundary-path-C6aAhZ_Z.js";
import "../../boundary-file-read-C_4eDsgv.js";
import "../../logger-Cj1gW39n.js";
import "../../exec-CoZBGadA.js";
import "../../workspace-BKu1apAZ.js";
import "../../agent-scope-hi5padcp.js";
import "../../registry-BitUbTFd.js";
import "../../zod-schema.core-CQKQOcOo.js";
import "../../resolve-route-CgImx9xe.js";
import { n as buildSingleProviderApiKeyCatalog } from "../../provider-catalog-CDZGogfC.js";
import "../../config-schema-DPYhEs-I.js";
import { t as buildNvidiaProvider } from "../../provider-catalog-w-H0GM19.js";
import { i as definePluginEntry } from "../../core-CkfqhjML.js";
import "../../secret-file-BNZi3S2B.js";
//#region extensions/nvidia/index.ts
const PROVIDER_ID = "nvidia";
var nvidia_default = definePluginEntry({
	id: PROVIDER_ID,
	name: "NVIDIA Provider",
	description: "Bundled NVIDIA provider plugin",
	register(api) {
		api.registerProvider({
			id: PROVIDER_ID,
			label: "NVIDIA",
			docsPath: "/providers/nvidia",
			envVars: ["NVIDIA_API_KEY"],
			auth: [],
			catalog: {
				order: "simple",
				run: (ctx) => buildSingleProviderApiKeyCatalog({
					ctx,
					providerId: PROVIDER_ID,
					buildProvider: buildNvidiaProvider
				})
			}
		});
	}
});
//#endregion
export { nvidia_default as default };
