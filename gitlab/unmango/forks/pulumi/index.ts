// import { projectIn, subgroup } from "../../../util";
// import { forksGroup } from "../group";

// export const forksPulumiGroup = subgroup("forks-pulumi", forksGroup, {
// 	path: "pulumi",
// 	description: "Forks of pulumi/* itself, apart from the original-work pulumi group above.",
// });

// // A fork of pulumi/pulumi, the CLI and engine.
// export const pulumi = projectIn(forksPulumiGroup, "pulumi", {
// 	description: "Pulumi - Infrastructure as Code in any programming language 🚀",
// });

// // A fork named exactly as upstream. Renaming breaks git remotes, forkctl tracking, and upstream PR history.
// export const crd2pulumi = projectIn(forksPulumiGroup, "crd2pulumi", {
// 	description: "Generate typed CustomResources from a Kubernetes CustomResourceDefinition",
// });

// // A fork named exactly as upstream. Renaming breaks git remotes, forkctl tracking, and upstream PR history.
// export const pulumiKubernetesx = projectIn(forksPulumiGroup, "pulumi-kubernetesx", {
// 	description: "Kubernetes for Everyone",
// });

// // A fork named exactly as upstream. Renaming breaks git remotes, forkctl tracking, and upstream PR history.
// export const pulumiTemplates = projectIn(forksPulumiGroup, "pulumi-templates", {
// 	description: "Templates used by `pulumi new`",
// });
