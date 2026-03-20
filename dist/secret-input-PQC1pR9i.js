import { t as buildSecretInputSchema } from "./secret-input-schema-DFCpvn-A.js";
import { z } from "zod";
//#region src/plugin-sdk/secret-input.ts
function buildOptionalSecretInputSchema() {
	return buildSecretInputSchema().optional();
}
function buildSecretInputArraySchema() {
	return z.array(buildSecretInputSchema());
}
//#endregion
export { buildSecretInputArraySchema as n, buildOptionalSecretInputSchema as t };
