# Graph Report - vcs  (2026-12-31)

## Corpus Check
- 92 files · ~17,669 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .lock 2, .patch 1)

## Summary
- 502 nodes · 677 edges · 50 communities (28 shown, 22 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.78)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a5e02c09`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Nix tooling GitLab groups
- Forked GitHub repos
- Forges, Homes and Mirrors
- pulumi-components
- github/index.ts
- TypeScript config
- Utility repos
- package.json
- push
- pulumi.ts
- Demos and rulesets
- ux.ts
- Library repos
- Application repos
- Fun repos
- Operator repos
- with
- Renovate config
- Pulumi plugin check
- Knowledge graph
- add-repo skill
- renovate-fixup.yml
- config
- Pulumi.yaml
- renovateFixup.ts
- sync-pulumi-sdks.sh
- homelab.ts
- personal.ts
- actions.ts
- security.ts
- labels.ts
- archived.ts

## God Nodes (most connected - your core abstractions)
1. `pulumi-components` - 19 edges
2. `compilerOptions` - 19 edges
3. `rootGroup` - 16 edges
4. `projectIn()` - 15 edges
5. `subgroup()` - 15 edges
6. `@pulumi/github` - 15 edges
7. `ADR 0002: The Forge program declares every repository with an on-prem copy` - 12 edges
8. `addMainRuleset()` - 10 edges
9. `@pulumi/pulumi` - 8 edges
10. `with` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Verify with tsc --noEmit and pulumi preview --diff` --semantically_similar_to--> `pulumi job (preview on PR, up on main)`  [INFERRED] [semantically similar]
  .claude/skills/add-repo/SKILL.md → .github/workflows/ci.yml
- `Create vs import (pulumi import with parent URN)` --semantically_similar_to--> `Home move procedure (import, state rm, zero deletes)`  [INFERRED] [semantically similar]
  .claude/skills/add-repo/SKILL.md → docs/adr/0002-forge-program-declares-on-prem-repos.md
- `ADR 0002: The Forge program declares every repository with an on-prem copy` --references--> `B2 state bucket backend (unstoppablemango-pulumi-state)`  [EXTRACTED]
  docs/adr/0002-forge-program-declares-on-prem-repos.md → Pulumi.yaml
- `Create vs import (pulumi import with parent URN)` --references--> `prod stack config`  [INFERRED]
  .claude/skills/add-repo/SKILL.md → Pulumi.prod.yaml
- `Use the glossary's vocabulary` --conceptually_related_to--> `Seed`  [INFERRED]
  docs/agents/domain.md → CONTEXT.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **On-prem forge ownership decision chain (ADR 0001 superseded by ADR 0002)** — docs_adr_0001_seed_stays_thin_decision, docs_adr_0002_forge_program_declares_on_prem_repos_decision, context_seed, context_forge_program, docs_adr_0002_forge_program_declares_on_prem_repos_unmango_scm [EXTRACTED 1.00]
- **Hosting domain model: Forge, Home, Mirror, Mirror hub, Seed, Forge program** — context_forge, context_home, context_mirror, context_mirror_hub, context_seed, context_forge_program [EXTRACTED 1.00]
- **Pulumi deploy pipeline: CI pulumi job, Key Vault secrets, B2 backend, prod stack** — _github_workflows_ci_pulumi_job, _github_workflows_ci_key_vault_secrets, pulumi_b2_state_backend, pulumi_prod_prod_stack_config, pulumi_vcs_project [INFERRED 0.85]

## Communities (50 total, 22 thin omitted)

### Community 0 - "Nix tooling GitLab groups"
Cohesion: 0.08
Nodes (33): aspireGroup, aspire2nix, bufGroup, buf2nix, dockerGroup, docker2nix, goreleaserGroup, goreleaser2nix (+25 more)

### Community 1 - "Forked GitHub repos"
Cohesion: 0.04
Nodes (51): akkaBootcamp, azureEmulator, azureFunctionsNodejsLibrary, bitnamiCharts, bitnamiContainers, cloudflareTunnelIngressController, cloudProviderProxmox, clusterApi (+43 more)

### Community 2 - "Forges, Homes and Mirrors"
Cohesion: 0.13
Nodes (21): Agent skills configuration, CLAUDE.md imports AGENTS.md, Forge, Forge program, Home, Mirror, Mirror hub, Seed (+13 more)

### Community 3 - "pulumi-components"
Cohesion: 0.22
Nodes (7): terraformProviderGit, terraformProviderPfSense, terraformProviderSmallImprovements, auctionApp, kubernetesTheWrongWay, openshiftLab, pulumi-components

### Community 4 - "github/index.ts"
Cohesion: 0.13
Nodes (12): adventOfCode, everybodyCodes, labeledRepos, labelOptions, lang, langTiers, mangoMtg, ouranosis (+4 more)

### Community 5 - "TypeScript config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, allowJs, jsx, lib, module, moduleDetection, moduleResolution (+12 more)

### Community 6 - "Utility repos"
Cohesion: 0.11
Nodes (17): confit, devcontainers, edd, fenced, forkctl, goreleaser2nix, gossamer2nix, ideas (+9 more)

### Community 7 - "package.json"
Cohesion: 0.14
Nodes (17): dependencies, pulumi-components@github:UnstoppableMango/pulumi-compon..., @pulumi/github@6.15.1, @pulumi/gitlab@10.5.0, @pulumi/pulumi@^3.226.0, @unmango/pulumi-git@https://github.com/UnstoppableMango/p..., devDependencies, @types/bun@latest (+9 more)

### Community 8 - "push"
Cohesion: 0.10
Nodes (19): jobs, push, name, on, workflow_run, permissions, actions, checks (+11 more)

### Community 9 - "pulumi.ts"
Cohesion: 0.25
Nodes (7): pulumi2nix, pulumiCiMgmt, pulumiComponents, pulumiKubernetesTheHardWay, pulumiProviderGit, pulumiProxmox, vcs

### Community 10 - "Demos and rulesets"
Cohesion: 0.24
Nodes (8): ansibleOrchard, fsharpPropertyTesting, gheIac, imaug, pulumiImaug, addMainRuleset(), MainRulesetArgs, @pulumi/github

### Community 11 - "ux.ts"
Cohesion: 0.18
Nodes (10): a2b, docker2nix, goProtocmd, openapi2go, openapi2terraform, pulumi2crd, sql2csharp, tdl (+2 more)

### Community 12 - "Library repos"
Cohesion: 0.20
Nodes (9): cliwrapFsharp, commandLineExtensions, dockerDotnetFsharp, dockerFsharp, dotnetProxmoxClient, godec, ihfs, nix (+1 more)

### Community 13 - "Application repos"
Cohesion: 0.25
Nodes (7): johnstonDems, keepers, mangomu, minecraftManager, slackerBot, xmageDocker, xmageRuleset

### Community 14 - "Fun repos"
Cohesion: 0.25
Nodes (7): audio, fpCs, http, ocamlGo, rest, x12, xml

### Community 16 - "Operator repos"
Cohesion: 0.25
Nodes (7): blockyController, blockyOperator, perryOperator, pfsenseOperator, plexOperator, pseudoSealedSecrets, wireguardOperator

### Community 17 - "with"
Cohesion: 0.05
Nodes (44): concurrency, cancel-in-progress, group, NEEDS, jobs, nix, pulumi, required (+36 more)

### Community 18 - "Renovate config"
Cohesion: 0.29
Nodes (6): extends, packageRules, $schema, github>UnstoppableMango/renovate-config, github>UnstoppableMango/renovate-config:nix, github>UnstoppableMango/renovate-config:nix-deploys

### Community 38 - "add-repo skill"
Cohesion: 0.12
Nodes (16): add-repo skill, PublicRepo / PrivateRepo / Fork components (pulumi-components), gitlab/ group directory tree, projectIn helper, Raw gh.Repository with protect: true, Verify with tsc --noEmit and pulumi preview --diff, unmango Cachix cache, check job (nix flake check) (+8 more)

### Community 39 - "renovate-fixup.yml"
Cohesion: 0.14
Nodes (13): concurrency, cancel-in-progress, group, permissions, uses, jobs, fixup, name (+5 more)

### Community 40 - "config"
Cohesion: 0.15
Nodes (12): config, git:auth, github:owner, github:token, gitlab:token, vcs:azureSubscriptionId, vcs:azureTenantId, encryptionsalt (+4 more)

### Community 41 - "Pulumi.yaml"
Cohesion: 0.20
Nodes (9): backend, url, config, pulumi:tags, description, name, value, runtime (+1 more)

### Community 44 - "homelab.ts"
Cohesion: 0.25
Nodes (7): azure, cairn, controlPlane, inoculant, pfsense, theclusterIo, theclusterLan

### Community 45 - "personal.ts"
Cohesion: 0.13
Nodes (14): config, controlPlane, dotfiles, hosts, iam, iamAzureVariables, me, nixos (+6 more)

### Community 46 - "actions.ts"
Cohesion: 0.29
Nodes (5): addForkPrApproval(), ApprovalPolicy, call(), github, scriptHash

### Community 47 - "security.ts"
Cohesion: 0.29
Nodes (7): addSecurityReporting(), call(), github, SecurityReportingOptions, @pulumi/command@1.2.1, @pulumi/command, @pulumi/pulumi

### Community 48 - "labels.ts"
Cohesion: 0.29
Nodes (6): addAgentLabels(), AgentLabelOptions, Label, LabeledRepo, triageLabels, wayfinderLabels

### Community 49 - "archived.ts"
Cohesion: 0.50
Nodes (3): github, infra, minecraftOperator

## Knowledge Gaps
- **11 isolated node(s):** `github>UnstoppableMango/renovate-config`, `github>UnstoppableMango/renovate-config:nix`, `github>UnstoppableMango/renovate-config:nix-deploys`, `@sapslaj/pulumi-gitea`, `SourceRepo` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 311 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@pulumi/pulumi` connect `security.ts` to `Nix tooling GitLab groups`, `package.json`, `renovateFixup.ts`, `Demos and rulesets`, `personal.ts`, `actions.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **What connects `github>UnstoppableMango/renovate-config`, `github>UnstoppableMango/renovate-config:nix`, `github>UnstoppableMango/renovate-config:nix-deploys` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Nix tooling GitLab groups` be split into smaller, more focused modules?**
  _Cohesion score 0.0798611111111111 - nodes in this community are weakly interconnected._
- **Why does `pulumi-components` connect `pulumi-components` to `Forked GitHub repos`, `github/index.ts`, `Utility repos`, `package.json`, `pulumi.ts`, `Demos and rulesets`, `ux.ts`, `homelab.ts`, `Application repos`, `Fun repos`, `Library repos`, `labels.ts`, `Operator repos`, `personal.ts`, `security.ts`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `Forked GitHub repos` be split into smaller, more focused modules?**
  _Cohesion score 0.038461538461538464 - nodes in this community are weakly interconnected._
- **Why does `@pulumi/github` connect `Demos and rulesets` to `github/index.ts`, `Utility repos`, `package.json`, `pulumi.ts`, `renovateFixup.ts`, `Library repos`, `Application repos`, `Fun repos`, `personal.ts`, `labels.ts`, `archived.ts`, `Operator repos`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `Forges, Homes and Mirrors` be split into smaller, more focused modules?**
  _Cohesion score 0.12615384615384614 - nodes in this community are weakly interconnected._