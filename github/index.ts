import * as gh from "@pulumi/github";
import * as pulumi from "@pulumi/pulumi";
import { integrationIds, PrivateRepo, PublicRepo } from "pulumi-components";
import * as repositories from "./repositories";
import { addForkPrApproval } from "./repositories/actions";
import * as archived from "./repositories/archived";
import {
	type AgentLabelOptions,
	addAgentLabels,
	type LabeledRepo,
} from "./repositories/labels";
import { addMainRuleset } from "./repositories/ruleset";
import {
	addSecurityReporting,
	type SecurityReportingOptions,
} from "./repositories/security";

const adventOfCode = new gh.Repository(
	"advent-of-code",
	{
		name: "advent-of-code",
		allowAutoMerge: true,
		allowMergeCommit: false,
		deleteBranchOnMerge: true,
		description: "Advent of Code solutions in various languages",
		hasIssues: true,
		securityAndAnalysis: {
			secretScanning: {
				status: "disabled",
			},
			secretScanningPushProtection: {
				status: "disabled",
			},
		},
		squashMergeCommitTitle: "PR_TITLE",
		topics: ["advent-of-code"],
		visibility: "public",
	},
	{ protect: true },
);

const everybodyCodes = new PublicRepo("everybody-codes", {
	description: "Everybody Codes solutions in various languages",
	requiredChecks: [],
});

const lang = new PublicRepo("lang", {
	description: "A programming language",
	requiredChecks: [{ context: "required", integrationId: integrationIds.github }],
});

// lang grows toward small milestones grouped into tiers (its README's
// Milestones section); each tier is a GitHub milestone that the open decisions
// and ideas attach to.
const langTiers: Record<string, string> = {
	a: "A. Hello world",
	b: "B. Turing complete",
	c: "C. Data",
	d: "D. Real programs",
	e: "E. Bootstrapping",
};

for (const [key, title] of Object.entries(langTiers)) {
	new gh.RepositoryMilestone(`lang-tier-${key}`, {
		owner: "UnstoppableMango",
		repository: lang.repo.name,
		title,
	});
}

const mangoMtg = new gh.Repository(
	"mango-mtg",
	{
		name: "mango-mtg",
		description: "Digital Magic: The Gathering",
		hasIssues: true,
		securityAndAnalysis: {
			secretScanning: {
				status: "disabled",
			},
			secretScanningPushProtection: {
				status: "disabled",
			},
		},
		visibility: "public",
	},
	{ protect: true },
);

const ouranosis = new PublicRepo("ouranosis", {
	description: "A game-ish kinda thing",
	requiredChecks: [{ context: "required", integrationId: integrationIds.github }],
	pages: { buildType: "workflow" },
});

const palumiWorld = new gh.Repository(
	"palumi-world",
	{
		name: "palumi-world",
		description: "My Palworld install",
		hasIssues: true,
		hasProjects: true,
		hasWiki: true,
		securityAndAnalysis: {
			secretScanning: {
				status: "enabled",
			},
			secretScanningPushProtection: {
				status: "enabled",
			},
		},
		visibility: "public",
	},
	{ protect: true },
);

const renovateConfig = new PublicRepo("renovate-config", {
	description: `UnstoppableMango's Renovate presets`,
	topics: ["renovate", "cicd", "bun"],
	requiredChecks: [{ context: "required", integrationId: integrationIds.github }],
});

const theCluster = new gh.Repository(
	"the-cluster",
	{
		name: "the-cluster",
		allowAutoMerge: true,
		allowMergeCommit: false,
		allowRebaseMerge: false,
		allowSquashMerge: true,
		allowUpdateBranch: true,
		deleteBranchOnMerge: true,
		description: "Source for THECLUSTER",
		hasIssues: true,
		securityAndAnalysis: {
			secretScanning: {
				status: "disabled",
			},
			secretScanningPushProtection: {
				status: "disabled",
			},
		},
		squashMergeCommitTitle: "PR_TITLE",
		visibility: "public",
		webCommitSignoffRequired: true,
	},
	{ protect: true },
);

addMainRuleset("advent-of-code", adventOfCode.name, { requiredChecks: [] });
addMainRuleset("mango-mtg", mangoMtg.name, { requiredChecks: [] });
addMainRuleset("palumi-world", palumiWorld.name, { requiredChecks: [] });

// This ruleset was made in the UI and adopted, so it keeps the import it was
// adopted with.
addMainRuleset(
	"the-cluster",
	theCluster.name,
	{ requiredChecks: [{ context: "required", integrationId: integrationIds.github }] },
	{ import: "the-cluster:6525623" },
);

// Every repository that isn't archived or a fork gets the agent labels. Each
// label is named for the repository's export, in kebab case, which matches the
// names the labels were first managed under. The modules export rulesets and
// forks too, which the loop skips.
const labeledRepos: Record<string, unknown> = {
	...repositories,
	adventOfCode,
	everybodyCodes,
	lang,
	mangoMtg,
	ouranosis,
	palumiWorld,
	renovateConfig,
	theCluster,
};

// Opt-outs, labels one repository adds, and labels made by hand that need importing before this program
// can manage them.
const labelOptions: Record<string, AgentLabelOptions> = {
	// The code reduction routine's pinned targets issue, which triage skips
	// (tdl's docs/agents/routines.md).
	tdl: {
		extraLabels: {
			"routine:targets": {
				color: "5319e7",
				description: "The code reduction routine's ranked targets",
			},
		},
	},
};

const isLabeledRepo = (x: unknown): x is LabeledRepo =>
	x instanceof PublicRepo ||
	x instanceof PrivateRepo ||
	x instanceof gh.Repository;
const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

for (const [key, repo] of Object.entries(labeledRepos)) {
	if (key in archived) continue;
	if (!isLabeledRepo(repo)) continue;
	addAgentLabels(kebab(key), repo, labelOptions[key]);
}

// The security reporting settings pulumi-github cannot declare, keyed by the
// repository's export like labelOptions.
const securityOptions: Record<string, SecurityReportingOptions> = {
	// The OpenSSF Best Practices badge asks for a private way to report a
	// vulnerability (tdl#1566); tdl's SECURITY.md (tdl#1573) links to the form
	// this opens.
	tdl: { privateVulnerabilityReporting: true },
};

for (const [key, opts] of Object.entries(securityOptions)) {
	const repo = labeledRepos[key];
	if (!(repo instanceof PublicRepo)) {
		throw new Error(`securityOptions names ${key}, which is no PublicRepo`);
	}
	addSecurityReporting(kebab(key), repo, opts);
}

// Relies on every unarchived bare gh.Repository here being public.
const publicName = (repo: unknown) =>
	repo instanceof PublicRepo
		? repo.repo.name
		: repo instanceof gh.Repository
			? repo.name
			: undefined;

// GitHub refuses the fork PR approval setting on private repositories.
for (const [key, repo] of Object.entries(labeledRepos)) {
	if (key in archived) continue;
	const name = publicName(repo);
	if (name) addForkPrApproval(kebab(key), name);
}

// Keyed by Cachix cache name.
const cachixTokens = new pulumi.Config().requireSecretObject<
	Record<string, string>
>("cachixTokens");

// The public Nix repositories, keyed by export like labelOptions.
const cachixRepos = [
	"a2b",
	"cliwrapFsharp",
	"confit",
	"docker2nix",
	"dotfiles",
	"fenced",
	"godec",
	"goreleaser2nix",
	"gossamer2nix",
	"hosts",
	"ideas",
	"ihfs",
	"inoculant",
	"lang",
	"nix",
	"nixos",
	"openapi2go",
	"ouranosis",
	"palworldUtils",
	"patchpad",
	"piaManualConnections",
	"pulumi2nix",
	"pulumiComponents",
	"pulumiProviderGit",
	"renovateConfig",
	"resume",
	"tdl",
	"terraformProviderPfSense",
	"theCluster",
	"theclusterLan",
	"unstoppablemango_io",
	"ux",
	"vcs",
	"wireguardCni",
	"xmageDocker",
];
const cachixCaches: Record<string, string> = { tdl: "unmango-tdl" };

for (const key of cachixRepos) {
	const repo = labeledRepos[key];
	const repository = publicName(repo);
	if (!repository) {
		throw new Error(`cachixRepos names ${key}, which is no public repo`);
	}
	const cache = cachixCaches[key] ?? "unstoppablemango";
	new gh.ActionsSecret(
		`${kebab(key)}-cachix-auth-token`,
		{
			repository,
			secretName: "CACHIX_AUTH_TOKEN",
			plaintextValue: cachixTokens.apply((tokens) => {
				const token = tokens[cache];
				if (!token) throw new Error(`cachixTokens has no ${cache}`);
				return token;
			}),
		},
		{ parent: repo as PublicRepo | gh.Repository },
	);
}
