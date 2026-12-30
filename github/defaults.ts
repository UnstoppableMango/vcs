import { runtime } from "@pulumi/pulumi";

// Every repository deletes a pull request's branch once it merges, whether it
// is a raw gh.Repository or comes from a pulumi-components component, forks included.
runtime.registerStackTransformation((args) =>
	args.type === "github:index/repository:Repository"
		? { props: { ...args.props, deleteBranchOnMerge: true }, opts: args.opts }
		: undefined,
);
