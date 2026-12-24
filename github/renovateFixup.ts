import * as gh from "@pulumi/github";
import { Config } from "@pulumi/pulumi";
import { cliwrapFsharp, tdl, vcs } from "./repositories";

const privateKey = new Config().requireSecret("renovateFixupAppPrivateKey");

// Repositories calling unmango/ci's renovate-fixup.yml. The key can write to
// every repository the App is installed on, and any branch's workflows can read
// a repository secret, so only main gets it.
const repositories = {
	"cliwrap-fsharp": cliwrapFsharp,
	tdl: tdl.repo,
	vcs: vcs.repo,
};

for (const [prefix, repo] of Object.entries(repositories)) {
	const name = `${prefix}-renovate-fixup`;
	const environment = new gh.RepositoryEnvironment(
		name,
		{
			repository: repo.name,
			environment: "renovate-fixup",
			deploymentBranchPolicy: {
				protectedBranches: false,
				customBranchPolicies: true,
			},
		},
		{ parent: repo },
	);
	const mainOnly = new gh.RepositoryEnvironmentDeploymentPolicy(
		name,
		{
			repository: repo.name,
			environment: environment.environment,
			branchPattern: "main",
		},
		{ parent: environment },
	);
	new gh.ActionsEnvironmentSecret(
		name,
		{
			repository: repo.name,
			environment: environment.environment,
			secretName: "RENOVATE_FIXUP_APP_PRIVATE_KEY",
			plaintextValue: privateKey,
		},
		{ parent: environment, dependsOn: mainOnly },
	);
}
