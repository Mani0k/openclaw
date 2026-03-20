import "./logger-DuCGUzrw.js";
import "./paths--dpZs6PJ.js";
import "./theme-CWrxY1-_.js";
import "./globals-CaOBH8qO.js";
import "./ansi-cwY8Vrne.js";
import "./utils-D-Q_XXg8.js";
import "./links-9HA8DunK.js";
import { n as VERSION } from "./version-GCXYdDuZ.js";
import { t as getCoreCliCommandDescriptors } from "./core-command-descriptors-DOYC9rD_.js";
import { n as getSubCliEntries } from "./subcli-descriptors-CmnCp-Ee.js";
import "./banner-D1KBCmtl.js";
import { t as configureProgramHelp } from "./help-DjLnQHUw.js";
import { Command } from "commander";
//#region src/cli/program/root-help.ts
function buildRootHelpProgram() {
	const program = new Command();
	configureProgramHelp(program, {
		programVersion: VERSION,
		channelOptions: [],
		messageChannelOptions: "",
		agentChannelOptions: ""
	});
	for (const command of getCoreCliCommandDescriptors()) program.command(command.name).description(command.description);
	for (const command of getSubCliEntries()) program.command(command.name).description(command.description);
	return program;
}
function outputRootHelp() {
	buildRootHelpProgram().outputHelp();
}
//#endregion
export { outputRootHelp };
